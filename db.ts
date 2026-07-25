/**
 * Karyab AI - Real Persistence Layer
 * -----------------------------------
 * Uses Node's built-in `node:sqlite` module so no extra native dependency
 * needs to be installed (works out of the box with Node.js >= 22.5).
 * The database is stored as a single file on disk (data/karyab.db) so
 * users, companies, job postings, and applications persist across restarts.
 */
import { DatabaseSync } from "node:sqlite";
import { randomUUID, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new DatabaseSync(path.join(DATA_DIR, "karyab.db"));

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE,
    phone TEXT,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'JOB_SEEKER',
    country TEXT,
    language TEXT DEFAULT 'en',
    is_verified INTEGER DEFAULT 0,
    created_at TEXT NOT NULL,
    last_login_at TEXT
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS companies (
    id TEXT PRIMARY KEY,
    owner_user_id TEXT NOT NULL,
    name TEXT NOT NULL,
    industry TEXT,
    country TEXT,
    website TEXT,
    verification_status TEXT DEFAULT 'PENDING',
    registration_number TEXT,
    official_email TEXT,
    contact_phone TEXT,
    verification_notes TEXT,
    rejection_reason TEXT,
    submitted_at TEXT,
    reviewed_at TEXT,
    reviewed_by TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY (owner_user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    company_id TEXT,
    company_name TEXT NOT NULL,
    title TEXT NOT NULL,
    department TEXT,
    location TEXT,
    is_remote INTEGER DEFAULT 0,
    employment_type TEXT DEFAULT 'FULL_TIME',
    salary_range TEXT,
    category TEXT,
    description TEXT,
    requirements TEXT,
    skills TEXT,
    experience_level TEXT DEFAULT 'Mid',
    status TEXT DEFAULT 'ACTIVE',
    views_count INTEGER DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    job_id TEXT NOT NULL,
    user_id TEXT NOT NULL,
    stage TEXT DEFAULT 'NEW',
    cover_note TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY (job_id) REFERENCES jobs(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    UNIQUE(job_id, user_id)
  );
`);

// ---------------------------------------------------------------------------
// Lightweight migration: add new columns to an existing `companies` table
// created before verification fields existed. Safe to run every startup.
// ---------------------------------------------------------------------------
const companyMigrationColumns: Array<[string, string]> = [
  ["registration_number", "TEXT"],
  ["official_email", "TEXT"],
  ["contact_phone", "TEXT"],
  ["verification_notes", "TEXT"],
  ["rejection_reason", "TEXT"],
  ["submitted_at", "TEXT"],
  ["reviewed_at", "TEXT"],
  ["reviewed_by", "TEXT"],
];
for (const [column, type] of companyMigrationColumns) {
  try {
    db.exec(`ALTER TABLE companies ADD COLUMN ${column} ${type};`);
  } catch {
    // Column already exists — safe to ignore.
  }
}

// ---------------------------------------------------------------------------
// Password hashing (scrypt, built into Node - no external dependency needed)
// ---------------------------------------------------------------------------
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  if (candidate.length !== expected.length) return false;
  return timingSafeEqual(candidate, expected);
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------
export interface DbUser {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  password_hash: string;
  role: "JOB_SEEKER" | "EMPLOYER" | "ADMIN";
  country: string | null;
  language: string | null;
  is_verified: number;
  created_at: string;
  last_login_at: string | null;
}

export function createUser(input: {
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
  role: "JOB_SEEKER" | "EMPLOYER" | "ADMIN";
  country?: string;
}): DbUser {
  const id = `usr_${randomUUID()}`;
  const now = new Date().toISOString();
  const stmt = db.prepare(`
    INSERT INTO users (id, full_name, email, phone, password_hash, role, country, is_verified, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)
  `);
  stmt.run(
    id,
    input.fullName,
    input.email || null,
    input.phone || null,
    hashPassword(input.password),
    input.role,
    input.country || null,
    now
  );
  return getUserById(id)!;
}

export function getUserByEmail(email: string): DbUser | undefined {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email) as DbUser | undefined;
}

export function getUserById(id: string): DbUser | undefined {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id) as DbUser | undefined;
}

export function touchLogin(userId: string) {
  db.prepare("UPDATE users SET last_login_at = ? WHERE id = ?").run(new Date().toISOString(), userId);
}

export function sanitizeUser(u: DbUser) {
  return {
    id: u.id,
    fullName: u.full_name,
    email: u.email,
    phone: u.phone,
    role: u.role,
    country: u.country,
    language: u.language,
    isVerified: !!u.is_verified,
    createdAt: u.created_at,
    lastLoginAt: u.last_login_at
  };
}

// ---------------------------------------------------------------------------
// Sessions (simple opaque bearer tokens, 30 day expiry)
// ---------------------------------------------------------------------------
export function createSession(userId: string): string {
  const token = randomBytes(32).toString("hex");
  const now = new Date();
  const expires = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  db.prepare("INSERT INTO sessions (token, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)").run(
    token,
    userId,
    now.toISOString(),
    expires.toISOString()
  );
  return token;
}

export function getUserByToken(token: string | undefined | null): DbUser | undefined {
  if (!token) return undefined;
  const row = db.prepare("SELECT * FROM sessions WHERE token = ?").get(token) as
    | { token: string; user_id: string; expires_at: string }
    | undefined;
  if (!row) return undefined;
  if (new Date(row.expires_at).getTime() < Date.now()) return undefined;
  return getUserById(row.user_id);
}

export function deleteSession(token: string) {
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
}

// ---------------------------------------------------------------------------
// Companies
// ---------------------------------------------------------------------------
export interface DbCompany {
  id: string;
  owner_user_id: string;
  name: string;
  industry: string | null;
  country: string | null;
  website: string | null;
  verification_status: "PENDING" | "SUBMITTED" | "VERIFIED" | "REJECTED";
  registration_number: string | null;
  official_email: string | null;
  contact_phone: string | null;
  verification_notes: string | null;
  rejection_reason: string | null;
  submitted_at: string | null;
  reviewed_at: string | null;
  reviewed_by: string | null;
  created_at: string;
}

export function getOrCreateCompanyForOwner(ownerUserId: string, name: string): { id: string } {
  const existing = db.prepare("SELECT id FROM companies WHERE owner_user_id = ?").get(ownerUserId) as
    | { id: string }
    | undefined;
  if (existing) return existing;
  const id = `co_${randomUUID()}`;
  db.prepare(`
    INSERT INTO companies (id, owner_user_id, name, verification_status, created_at)
    VALUES (?, ?, ?, 'PENDING', ?)
  `).run(id, ownerUserId, name, new Date().toISOString());
  return { id };
}

export function getCompanyByOwner(ownerUserId: string): DbCompany | undefined {
  return db.prepare("SELECT * FROM companies WHERE owner_user_id = ?").get(ownerUserId) as
    | DbCompany
    | undefined;
}

export function getCompanyById(companyId: string): DbCompany | undefined {
  return db.prepare("SELECT * FROM companies WHERE id = ?").get(companyId) as DbCompany | undefined;
}

// Employer fills out verification info -> moves company from PENDING to
// SUBMITTED so an admin can review it. Job posting is blocked until VERIFIED.
export function submitCompanyVerification(
  companyId: string,
  input: {
    name?: string;
    industry?: string;
    country?: string;
    website?: string;
    registrationNumber?: string;
    officialEmail?: string;
    contactPhone?: string;
    notes?: string;
  }
): void {
  db.prepare(`
    UPDATE companies SET
      name = COALESCE(?, name),
      industry = COALESCE(?, industry),
      country = COALESCE(?, country),
      website = COALESCE(?, website),
      registration_number = ?,
      official_email = ?,
      contact_phone = ?,
      verification_notes = ?,
      verification_status = 'SUBMITTED',
      rejection_reason = NULL,
      submitted_at = ?
    WHERE id = ?
  `).run(
    input.name ?? null,
    input.industry ?? null,
    input.country ?? null,
    input.website ?? null,
    input.registrationNumber ?? null,
    input.officialEmail ?? null,
    input.contactPhone ?? null,
    input.notes ?? null,
    new Date().toISOString(),
    companyId
  );
}

export function listCompaniesByStatus(status: string): DbCompany[] {
  return db.prepare("SELECT * FROM companies WHERE verification_status = ? ORDER BY submitted_at ASC").all(
    status
  ) as DbCompany[];
}

export function reviewCompany(
  companyId: string,
  decision: "VERIFIED" | "REJECTED",
  reviewerUserId: string,
  rejectionReason?: string
): void {
  db.prepare(`
    UPDATE companies SET
      verification_status = ?,
      reviewed_at = ?,
      reviewed_by = ?,
      rejection_reason = ?
    WHERE id = ?
  `).run(
    decision,
    new Date().toISOString(),
    reviewerUserId,
    decision === "REJECTED" ? rejectionReason ?? "Not specified" : null,
    companyId
  );
}

// ---------------------------------------------------------------------------
// Jobs
// ---------------------------------------------------------------------------
export interface DbJob {
  id: string;
  company_id: string | null;
  company_name: string;
  title: string;
  department: string | null;
  location: string | null;
  is_remote: number;
  employment_type: string;
  salary_range: string | null;
  category: string | null;
  description: string | null;
  requirements: string | null; // JSON string array
  skills: string | null; // JSON string array
  experience_level: string;
  status: string;
  views_count: number;
  created_at: string;
}

export function createJob(input: {
  companyId: string | null;
  companyName: string;
  title: string;
  department?: string;
  location?: string;
  isRemote?: boolean;
  employmentType?: string;
  salaryRange?: string;
  category?: string;
  description?: string;
  requirements?: string[];
  skills?: string[];
  experienceLevel?: string;
}): DbJob {
  const id = `job_${randomUUID()}`;
  db.prepare(`
    INSERT INTO jobs (
      id, company_id, company_name, title, department, location, is_remote,
      employment_type, salary_range, category, description, requirements, skills,
      experience_level, status, views_count, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ACTIVE', 0, ?)
  `).run(
    id,
    input.companyId,
    input.companyName,
    input.title,
    input.department || null,
    input.location || null,
    input.isRemote ? 1 : 0,
    input.employmentType || "FULL_TIME",
    input.salaryRange || null,
    input.category || null,
    input.description || null,
    JSON.stringify(input.requirements || []),
    JSON.stringify(input.skills || []),
    input.experienceLevel || "Mid",
    new Date().toISOString()
  );
  return getJobById(id)!;
}

export function getJobById(id: string): DbJob | undefined {
  return db.prepare("SELECT * FROM jobs WHERE id = ?").get(id) as DbJob | undefined;
}

export function searchJobs(filters: { q?: string; category?: string; remoteOnly?: boolean; location?: string }): DbJob[] {
  let sql = "SELECT * FROM jobs WHERE status = 'ACTIVE'";
  const params: any[] = [];
  if (filters.q) {
    sql += " AND (title LIKE ? OR description LIKE ? OR company_name LIKE ?)";
    const like = `%${filters.q}%`;
    params.push(like, like, like);
  }
  if (filters.category) {
    sql += " AND category = ?";
    params.push(filters.category);
  }
  if (filters.remoteOnly) {
    sql += " AND is_remote = 1";
  }
  if (filters.location) {
    sql += " AND location LIKE ?";
    params.push(`%${filters.location}%`);
  }
  sql += " ORDER BY created_at DESC";
  return db.prepare(sql).all(...params) as DbJob[];
}

export function getJobsByCompanyOwner(ownerUserId: string): DbJob[] {
  return db.prepare(`
    SELECT jobs.* FROM jobs
    JOIN companies ON companies.id = jobs.company_id
    WHERE companies.owner_user_id = ?
    ORDER BY jobs.created_at DESC
  `).all(ownerUserId) as DbJob[];
}

export function incrementJobViews(jobId: string) {
  db.prepare("UPDATE jobs SET views_count = views_count + 1 WHERE id = ?").run(jobId);
}

export function jobApplicantsCount(jobId: string): number {
  const row = db.prepare("SELECT COUNT(*) as c FROM applications WHERE job_id = ?").get(jobId) as { c: number };
  return row.c;
}

// ---------------------------------------------------------------------------
// Applications
// ---------------------------------------------------------------------------
export function applyToJob(jobId: string, userId: string, coverNote?: string) {
  const id = `app_${randomUUID()}`;
  db.prepare(`
    INSERT INTO applications (id, job_id, user_id, stage, cover_note, created_at)
    VALUES (?, ?, ?, 'NEW', ?, ?)
  `).run(id, jobId, userId, coverNote || null, new Date().toISOString());
  return id;
}

export function hasApplied(jobId: string, userId: string): boolean {
  const row = db.prepare("SELECT id FROM applications WHERE job_id = ? AND user_id = ?").get(jobId, userId);
  return !!row;
}

export function getApplicationsForUser(userId: string) {
  return db.prepare(`
    SELECT applications.*, jobs.title as job_title, jobs.company_name
    FROM applications
    JOIN jobs ON jobs.id = applications.job_id
    WHERE applications.user_id = ?
    ORDER BY applications.created_at DESC
  `).all(userId);
}

export function getApplicantsForJob(jobId: string) {
  return db.prepare(`
    SELECT applications.*, users.full_name, users.email, users.phone
    FROM applications
    JOIN users ON users.id = applications.user_id
    WHERE applications.job_id = ?
    ORDER BY applications.created_at DESC
  `).all(jobId);
}

export function updateApplicationStage(applicationId: string, stage: string) {
  db.prepare("UPDATE applications SET stage = ? WHERE id = ?").run(stage, applicationId);
}

// ---------------------------------------------------------------------------
// One-time seed so job search isn't empty on a brand new database
// ---------------------------------------------------------------------------
export function seedIfEmpty() {
  const count = (db.prepare("SELECT COUNT(*) as c FROM jobs").get() as { c: number }).c;
  if (count > 0) return;

  const seedJobs = [
    {
      title: "Senior Full Stack Systems Architect",
      companyName: "Karyab Enterprise Systems",
      location: "Kabul, Afghanistan",
      isRemote: true,
      category: "Information Technology",
      description: "Design and build scalable web platforms serving job seekers across Afghanistan and the region.",
      skills: ["React", "TypeScript", "Node.js", "PostgreSQL"],
      salaryRange: "$2,500 - $4,000 / month",
      experienceLevel: "Senior"
    },
    {
      title: "AI & Machine Learning Engineer",
      companyName: "Karyab Enterprise Systems",
      location: "Remote",
      isRemote: true,
      category: "Artificial Intelligence",
      description: "Build and fine-tune the AI matching and resume optimization engines that power Karyab AI.",
      skills: ["Python", "Gemini API", "Vector Search"],
      salaryRange: "$3,000 - $4,500 / month",
      experienceLevel: "Mid"
    },
    {
      title: "Civil Engineering Project Manager",
      companyName: "Kabul Urban Infrastructure Corp",
      location: "Kabul, Afghanistan",
      isRemote: false,
      category: "Engineering & Construction",
      description: "Lead infrastructure projects across urban development sites in Kabul.",
      skills: ["Project Management", "AutoCAD", "Civil Engineering"],
      salaryRange: "$1,200 - $2,000 / month",
      experienceLevel: "Senior"
    }
  ];

  for (const j of seedJobs) {
    createJob({
      companyId: null,
      companyName: j.companyName,
      title: j.title,
      location: j.location,
      isRemote: j.isRemote,
      category: j.category,
      description: j.description,
      skills: j.skills,
      salaryRange: j.salaryRange,
      experienceLevel: j.experienceLevel
    });
  }
}

export default db;
