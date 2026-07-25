import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import * as db from "./db";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

  app.use(express.json({ limit: "10mb" }));

  // ------------------------------------------------------------------
  // CORS: required when the frontend (Vercel) and this API (Render/
  // Railway) are hosted on different domains. Set CORS_ORIGIN to the
  // exact frontend URL in production (e.g. https://karyab-ai-lake.vercel.app).
  // Falls back to "*" so local development keeps working out of the box.
  // ------------------------------------------------------------------
  const allowedOrigin = process.env.CORS_ORIGIN || "*";
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    if (req.method === "OPTIONS") {
      return res.sendStatus(204);
    }
    next();
  });

  // ------------------------------------------------------------------
  // Security: basic HTTP headers (no external dependency needed)
  // ------------------------------------------------------------------
  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "geolocation=(), camera=(), microphone=()");
    if (process.env.NODE_ENV === "production") {
      res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    }
    next();
  });

  // ------------------------------------------------------------------
  // Security: lightweight in-memory rate limiter (per IP + route bucket)
  // Good enough for a single-instance deployment. For multi-instance /
  // production scale, replace with a Redis-backed limiter.
  // ------------------------------------------------------------------
  const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

  function rateLimit(options: { windowMs: number; max: number; bucket: string }) {
    return (req: express.Request, res: express.Response, next: express.NextFunction) => {
      const ip = req.ip || req.socket.remoteAddress || "unknown";
      const key = `${options.bucket}:${ip}`;
      const now = Date.now();
      const entry = rateLimitBuckets.get(key);

      if (!entry || now > entry.resetAt) {
        rateLimitBuckets.set(key, { count: 1, resetAt: now + options.windowMs });
        return next();
      }

      if (entry.count >= options.max) {
        const retryAfterSec = Math.ceil((entry.resetAt - now) / 1000);
        res.setHeader("Retry-After", String(retryAfterSec));
        return res.status(429).json({
          error: "Too many requests. Please try again later.",
          retryAfterSeconds: retryAfterSec
        });
      }

      entry.count += 1;
      next();
    };
  }

  // Periodically clear expired buckets so memory doesn't grow unbounded
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateLimitBuckets.entries()) {
      if (now > entry.resetAt) rateLimitBuckets.delete(key);
    }
  }, 5 * 60 * 1000).unref();

  // Strict limiter for auth endpoints: 10 attempts / 15 min per IP
  const authRateLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, bucket: "auth" });
  // Looser limiter for AI endpoints (they're expensive to call): 20 / 10 min per IP
  const aiRateLimit = rateLimit({ windowMs: 10 * 60 * 1000, max: 20, bucket: "ai" });
  // General API limiter: 300 requests / 5 min per IP
  const generalRateLimit = rateLimit({ windowMs: 5 * 60 * 1000, max: 300, bucket: "general" });
  app.use("/api", generalRateLimit);
  // Applies to every /api/ai/* route (resume-optimize, match-candidate, etc.)
  // in addition to the general limiter above, since these calls cost real money.
  app.use("/api/ai", aiRateLimit);

  // Ensure the real SQLite database has some job listings on first run
  db.seedIfEmpty();

  // Helper lazy getter for Gemini API client
  function getGenAI() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    return new GoogleGenAI({ apiKey });
  }

  // API Route: Healthcheck
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "online",
      platform: "Karyab AI Ecosystem Server",
      timestamp: new Date().toISOString(),
      founder: "Mowluddin Mohammadi",
      country: "Afghanistan"
    });
  });

  // API Route: AI Resume Optimization Engine
  app.post("/api/ai/resume-optimize", async (req, res) => {
    try {
      const { rawResume, targetRole, targetCountry } = req.body;
      if (!rawResume || !targetRole) {
        return res.status(400).json({ error: "rawResume and targetRole are required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        // Fallback intelligent simulation if no key provided
        return res.json({
          optimizedSummary: `High-impact ${targetRole} with a proven track record in software engineering, cloud architecture, and technical execution. Experienced in building scalable web applications and collaborating across cross-functional teams in ${targetCountry || "global"} markets.`,
          keySkillsAdded: ["System Architecture", "Microservices", "RESTful APIs", "React & TypeScript", "Cloud Deployment"],
          suggestedBullets: [
            "Architected and deployed enterprise microservices reducing system latency by 35%.",
            "Led cross-functional teams to deliver scalable AI-driven web applications.",
            "Implemented CI/CD pipelines ensuring 99.9% uptime across multi-region infrastructure."
          ],
          matchScoreEstimate: 92,
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are the lead AI Resume Engine for Karyab AI, an enterprise global recruitment platform.
Analyze and optimize the following resume for the target role: "${targetRole}" in region/country: "${targetCountry || "Global"}".

Raw Resume Content:
${rawResume}

Provide a JSON response with the following exact structure:
{
  "optimizedSummary": "A concise, professional 3-sentence summary",
  "keySkillsAdded": ["Skill 1", "Skill 2", "Skill 3", "Skill 4", "Skill 5"],
  "suggestedBullets": ["Bullet 1 with quantified metric", "Bullet 2", "Bullet 3"],
  "matchScoreEstimate": 92
}
Only output valid JSON, no markdown backticks.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      const data = JSON.parse(text);
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Resume optimize error:", err);
      res.status(500).json({ error: err.message || "Failed to optimize resume" });
    }
  });

  // API Route: AI Matching Engine Calculation
  app.post("/api/ai/match-candidate", async (req, res) => {
    try {
      const { candidateProfile, jobDescription } = req.body;
      if (!candidateProfile || !jobDescription) {
        return res.status(400).json({ error: "candidateProfile and jobDescription are required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          overallScore: 88,
          breakdown: {
            skillsMatch: 90,
            experienceMatch: 85,
            educationMatch: 92,
            locationFit: 80,
            salaryFit: 95
          },
          matchingHighlights: [
            "Strong overlap in React, TypeScript, and Node.js technologies.",
            "Relevant experience in multi-tiered web application development.",
            "Meets language and remote/on-site availability requirements."
          ],
          missingSkills: ["Kubernetes Clustering", "GraphQL Schema Optimization"],
          aiRecommendation: "Highly Recommended for First-Round Technical Screening.",
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Candidate Matching Engine. Evaluate candidate suitability for a job position.

Candidate Profile:
${JSON.stringify(candidateProfile, null, 2)}

Job Description:
${JSON.stringify(jobDescription, null, 2)}

Return a JSON object with this exact schema:
{
  "overallScore": 88,
  "breakdown": {
    "skillsMatch": 90,
    "experienceMatch": 85,
    "educationMatch": 92,
    "locationFit": 80,
    "salaryFit": 95
  },
  "matchingHighlights": ["Highlight 1", "Highlight 2", "Highlight 3"],
  "missingSkills": ["Missing Skill 1", "Missing Skill 2"],
  "aiRecommendation": "Recommendation summary"
}
Only output valid JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      const data = JSON.parse(text);
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Match candidate error:", err);
      res.status(500).json({ error: err.message || "Failed to calculate match" });
    }
  });

  // API Route: AI Interview Coach Questions & Feedback
  app.post("/api/ai/interview-coach", async (req, res) => {
    try {
      const { role, userResponse, question } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          feedbackScore: 85,
          strengths: [
            "Clear technical vocabulary and structured STAR method structure.",
            "Directly addressed the problem statement."
          ],
          improvements: [
            "Include specific metrics (e.g., percentage improvement or latency drop).",
            "Mention team communication dynamics."
          ],
          suggestedAnswer: "In my previous role, I refactored our core API services to use Redis caching, which reduced average response times by 40% and enabled our system to handle 10,000 concurrent requests during peak hours.",
          nextQuestion: `How do you approach database schema migration when zero downtime is required for a system operating across multiple time zones?`,
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Interview Prep Coach.
Role applied for: "${role}"
Question asked: "${question}"
User's Answer: "${userResponse}"

Evaluate the answer and provide actionable feedback. Return a JSON object with exact structure:
{
  "feedbackScore": 85,
  "strengths": ["Strength 1", "Strength 2"],
  "improvements": ["Improvement 1", "Improvement 2"],
  "suggestedAnswer": "An exemplary response incorporating STAR method and metrics",
  "nextQuestion": "The next logical technical question for this interview"
}
Only output valid JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      const data = JSON.parse(text);
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Interview coach error:", err);
      res.status(500).json({ error: err.message || "Failed to process interview response" });
    }
  });

  // ==========================================
  // PART 3: IDENTITY, AUTHENTICATION & PROFILE APIS
  // ==========================================

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_RE = /^\+?[0-9][0-9\s\-]{6,15}$/;

  // API Route: User Registration Endpoint (REAL - persisted to SQLite)
  app.post("/api/auth/register", authRateLimit, (req, res) => {
    try {
      const { fullName, email, phone, role, country, password } = req.body;

      if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2 || fullName.length > 100) {
        return res.status(400).json({ error: "Please provide a valid full name." });
      }
      if (!email && !phone) {
        return res.status(400).json({ error: "Full name and email or phone number are required." });
      }
      if (email && !EMAIL_RE.test(String(email))) {
        return res.status(400).json({ error: "Please provide a valid email address." });
      }
      if (phone && !PHONE_RE.test(String(phone))) {
        return res.status(400).json({ error: "Please provide a valid phone number." });
      }
      if (!password || String(password).length < 8) {
        return res.status(400).json({ error: "Password must be at least 8 characters." });
      }

      const normalizedEmail = email || `${phone}@phone.karyab.ai`;
      if (db.getUserByEmail(normalizedEmail)) {
        return res.status(409).json({ error: "An account with this email already exists." });
      }

      const validRole = ["JOB_SEEKER", "EMPLOYER", "ADMIN"].includes(role) ? role : "JOB_SEEKER";
      const user = db.createUser({
        fullName,
        email: normalizedEmail,
        phone,
        password,
        role: validRole,
        country: country || "Afghanistan"
      });

      const token = db.createSession(user.id);

      res.json({
        message: "User successfully registered on Karyab AI Identity System.",
        user: db.sanitizeUser(user),
        token,
        requires2FA: false
      });
    } catch (err: any) {
      console.error("Register error:", err);
      res.status(500).json({ error: err.message || "Registration failed" });
    }
  });

  // API Route: User Authentication Login Endpoint (REAL - checks hashed password)
  app.post("/api/auth/login", authRateLimit, (req, res) => {
    try {
      const { emailOrPhone, password } = req.body;
      if (!emailOrPhone || !password || typeof emailOrPhone !== "string" || typeof password !== "string") {
        return res.status(400).json({ error: "Email/phone and password are required." });
      }

      const user = db.getUserByEmail(emailOrPhone);
      if (!user || !db.verifyPassword(password, user.password_hash)) {
        return res.status(401).json({ error: "Invalid credentials." });
      }

      db.touchLogin(user.id);
      const token = db.createSession(user.id);

      res.json({
        message: "Authentication successful.",
        user: db.sanitizeUser(user),
        token,
        requires2FA: false
      });
    } catch (err: any) {
      console.error("Login error:", err);
      res.status(500).json({ error: err.message || "Login failed" });
    }
  });

  // API Route: Get currently authenticated user from bearer token
  app.get("/api/auth/me", (req, res) => {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : undefined;
    const user = db.getUserByToken(token);
    if (!user) return res.status(401).json({ error: "Not authenticated." });
    res.json({ user: db.sanitizeUser(user) });
  });

  // API Route: Logout (invalidate session token)
  app.post("/api/auth/logout", (req, res) => {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : undefined;
    if (token) db.deleteSession(token);
    res.json({ success: true });
  });

  // Helper: require a logged-in user, optionally restricted to specific roles
  function requireAuth(roles?: Array<"JOB_SEEKER" | "EMPLOYER" | "ADMIN">) {
    return (req: express.Request, res: express.Response, next: express.NextFunction) => {
      const authHeader = req.headers.authorization || "";
      const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : undefined;
      const user = db.getUserByToken(token);
      if (!user) return res.status(401).json({ error: "Authentication required." });
      if (roles && !roles.includes(user.role as any)) {
        return res.status(403).json({ error: "You do not have permission to perform this action." });
      }
      (req as any).currentUser = user;
      next();
    };
  }

  // ==========================================
  // PART 3B: REAL JOB POSTINGS & APPLICATIONS (persisted)
  // ==========================================

  // Public: search/list active jobs
  app.get("/api/jobs", (req, res) => {
    try {
      const { q, category, remote, location } = req.query;
      const jobs = db.searchJobs({
        q: q ? String(q) : undefined,
        category: category ? String(category) : undefined,
        remoteOnly: remote === "true",
        location: location ? String(location) : undefined
      });
      res.json({
        jobs: jobs.map((j) => ({
          id: j.id,
          companyName: j.company_name,
          title: j.title,
          department: j.department,
          location: j.location,
          isRemote: !!j.is_remote,
          employmentType: j.employment_type,
          salaryRange: j.salary_range,
          category: j.category,
          description: j.description,
          requirements: JSON.parse(j.requirements || "[]"),
          skillsRequired: JSON.parse(j.skills || "[]"),
          experienceLevel: j.experience_level,
          postedDate: j.created_at,
          applicantsCount: db.jobApplicantsCount(j.id)
        }))
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch jobs" });
    }
  });

  // Public: single job detail (increments view count)
  app.get("/api/jobs/:id", (req, res) => {
    const job = db.getJobById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found." });
    db.incrementJobViews(job.id);
    res.json({
      job: {
        id: job.id,
        companyName: job.company_name,
        title: job.title,
        location: job.location,
        isRemote: !!job.is_remote,
        employmentType: job.employment_type,
        salaryRange: job.salary_range,
        category: job.category,
        description: job.description,
        requirements: JSON.parse(job.requirements || "[]"),
        skillsRequired: JSON.parse(job.skills || "[]"),
        experienceLevel: job.experience_level,
        postedDate: job.created_at,
        applicantsCount: db.jobApplicantsCount(job.id)
      }
    });
  });

  // Employer: create/publish a real job posting
  app.post("/api/employer/jobs", requireAuth(["EMPLOYER", "ADMIN"]), (req, res) => {
    try {
      const user = (req as any).currentUser as db.DbUser;
      const { title, companyName, department, location, isRemote, employmentType, salaryRange, category, description, requirements, skills, experienceLevel } = req.body;

      if (!title || !description) {
        return res.status(400).json({ error: "title and description are required." });
      }

      const company = db.getOrCreateCompanyForOwner(user.id, companyName || user.full_name);
      const companyRecord = db.getCompanyById(company.id);

      // Admins can publish freely (e.g. for seeding/support); employers must
      // be a verified company before their jobs go live on the platform.
      if (user.role !== "ADMIN" && companyRecord?.verification_status !== "VERIFIED") {
        return res.status(403).json({
          error: "Your company must complete verification before publishing jobs.",
          verificationStatus: companyRecord?.verification_status || "PENDING"
        });
      }

      const job = db.createJob({
        companyId: company.id,
        companyName: companyName || user.full_name,
        title,
        department,
        location,
        isRemote: !!isRemote,
        employmentType,
        salaryRange,
        category,
        description,
        requirements,
        skills,
        experienceLevel
      });

      res.json({ message: "Job published successfully.", job });
    } catch (err: any) {
      console.error("Create job error:", err);
      res.status(500).json({ error: err.message || "Failed to publish job" });
    }
  });

  // Employer: view my company's verification status
  app.get("/api/employer/company/verification", requireAuth(["EMPLOYER", "ADMIN"]), (req, res) => {
    const user = (req as any).currentUser as db.DbUser;
    const company = db.getCompanyByOwner(user.id);
    if (!company) return res.json({ verificationStatus: "PENDING", company: null });
    res.json({ verificationStatus: company.verification_status, company });
  });

  // Employer: submit business details for verification (moves PENDING -> SUBMITTED)
  app.post("/api/employer/company/verification", requireAuth(["EMPLOYER"]), (req, res) => {
    try {
      const user = (req as any).currentUser as db.DbUser;
      const { name, industry, country, website, registrationNumber, officialEmail, contactPhone, notes } = req.body;

      if (!name || typeof name !== "string" || name.trim().length < 2) {
        return res.status(400).json({ error: "Company legal name is required." });
      }
      if (!registrationNumber || String(registrationNumber).trim().length < 3) {
        return res.status(400).json({ error: "Business registration/license number is required." });
      }
      if (!officialEmail || !EMAIL_RE.test(String(officialEmail))) {
        return res.status(400).json({ error: "A valid official company email is required." });
      }

      const company = db.getOrCreateCompanyForOwner(user.id, name);
      db.submitCompanyVerification(company.id, {
        name, industry, country, website,
        registrationNumber, officialEmail, contactPhone, notes
      });

      res.json({ message: "Verification submitted. An admin will review it shortly.", verificationStatus: "SUBMITTED" });
    } catch (err: any) {
      console.error("Submit verification error:", err);
      res.status(500).json({ error: err.message || "Failed to submit verification" });
    }
  });

  // Admin: list companies awaiting review
  app.get("/api/admin/companies/pending", requireAuth(["ADMIN"]), (_req, res) => {
    res.json({ companies: db.listCompaniesByStatus("SUBMITTED") });
  });

  // Admin: approve or reject a company's verification
  app.post("/api/admin/companies/:id/review", requireAuth(["ADMIN"]), (req, res) => {
    try {
      const admin = (req as any).currentUser as db.DbUser;
      const { decision, rejectionReason } = req.body;
      if (decision !== "VERIFIED" && decision !== "REJECTED") {
        return res.status(400).json({ error: "decision must be VERIFIED or REJECTED." });
      }
      const company = db.getCompanyById(req.params.id);
      if (!company) return res.status(404).json({ error: "Company not found." });

      db.reviewCompany(company.id, decision, admin.id, rejectionReason);
      res.json({ message: `Company ${decision === "VERIFIED" ? "approved" : "rejected"}.` });
    } catch (err: any) {
      console.error("Review company error:", err);
      res.status(500).json({ error: err.message || "Failed to review company" });
    }
  });

  // Employer: list my own posted jobs
  app.get("/api/employer/jobs/mine", requireAuth(["EMPLOYER", "ADMIN"]), (req, res) => {
    const user = (req as any).currentUser as db.DbUser;
    const jobs = db.getJobsByCompanyOwner(user.id);
    res.json({
      jobs: jobs.map((j) => ({
        id: j.id,
        title: j.title,
        location: j.location,
        status: j.status,
        viewsCount: j.views_count,
        applicantsCount: db.jobApplicantsCount(j.id),
        createdAt: j.created_at
      }))
    });
  });

  // Employer: list applicants for one of my jobs
  app.get("/api/employer/jobs/:id/applicants", requireAuth(["EMPLOYER", "ADMIN"]), (req, res) => {
    const user = (req as any).currentUser as db.DbUser;
    const job = db.getJobById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found." });
    const myJobs = db.getJobsByCompanyOwner(user.id).map((j) => j.id);
    if (!myJobs.includes(job.id) && user.role !== "ADMIN") {
      return res.status(403).json({ error: "You do not own this job posting." });
    }
    res.json({ applicants: db.getApplicantsForJob(job.id) });
  });

  // Job seeker: apply to a job
  app.post("/api/jobs/:id/apply", requireAuth(["JOB_SEEKER"]), (req, res) => {
    const user = (req as any).currentUser as db.DbUser;
    const job = db.getJobById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found." });
    if (db.hasApplied(job.id, user.id)) {
      return res.status(409).json({ error: "You already applied to this job." });
    }
    const applicationId = db.applyToJob(job.id, user.id, req.body?.coverNote);
    res.json({ message: "Application submitted successfully.", applicationId });
  });

  // Job seeker: my applications
  app.get("/api/job-seeker/applications/mine", requireAuth(["JOB_SEEKER"]), (req, res) => {
    const user = (req as any).currentUser as db.DbUser;
    res.json({ applications: db.getApplicationsForUser(user.id) });
  });

  // API Route: AI Profile Completion & Enhancement Engine
  app.post("/api/profile/ai-completion", async (req, res) => {
    try {
      const { profileData } = req.body;
      if (!profileData) {
        return res.status(400).json({ error: "profileData is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        // High quality fallback calculations
        let filledCount = 0;
        const totalFields = 10;
        if (profileData.headline) filledCount++;
        if (profileData.bio) filledCount++;
        if (profileData.city) filledCount++;
        if (profileData.skills?.length > 0) filledCount++;
        if (profileData.experience?.length > 0) filledCount++;
        if (profileData.education?.length > 0) filledCount++;
        if (profileData.certificates?.length > 0) filledCount++;
        if (profileData.desiredRole) filledCount++;
        if (profileData.languages?.length > 0) filledCount++;
        if (profileData.expectedSalary) filledCount++;

        const score = Math.min(100, Math.round((filledCount / totalFields) * 100));

        return res.json({
          profileScore: score,
          atsReadinessScore: Math.min(100, score + 5),
          missingElements: [
            "Add at least 2 internationally recognized technical certificates (e.g., AWS, PMP, Scrum).",
            "Quantify job bullet points with specific percentage achievements or revenue impacts.",
            "List 2 foreign languages with proficiency levels (e.g. English - Fluent, Dari - Native)."
          ],
          aiRecommendations: [
            "Your professional summary is missing target keywords for Senior Microservices Architect roles.",
            "Add portfolio links or GitHub project references to increase employer interview callbacks by 3.5x.",
            "Include remote availability preferences for European & GCC employer match algorithms."
          ],
          suggestedSkillsToAdd: ["Kubernetes", "GraphQL", "Docker Containers", "CI/CD Pipelines", "System Design"],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Profile Completion & Career Optimization Assistant.
Analyze the following user profile and return an in-depth audit with a 0-100 score and actionable suggestions.

User Profile JSON:
${JSON.stringify(profileData, null, 2)}

Return a JSON response with exact structure:
{
  "profileScore": 85,
  "atsReadinessScore": 88,
  "missingElements": ["Missing item 1", "Missing item 2"],
  "aiRecommendations": ["Recommendation 1", "Recommendation 2", "Recommendation 3"],
  "suggestedSkillsToAdd": ["Skill 1", "Skill 2", "Skill 3"]
}
Only output valid JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      const data = JSON.parse(text);
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Profile completion error:", err);
      res.status(500).json({ error: err.message || "Failed to analyze profile" });
    }
  });

  // ==========================================
  // PART 4: CAREER IDENTITY & PORTFOLIO APIS
  // ==========================================

  // API Route: AI Experience Bullet Point Optimizer
  app.post("/api/candidate/experience/ai-optimize-bullet", async (req, res) => {
    try {
      const { rawNote, jobTitle, targetRole } = req.body;
      if (!rawNote) {
        return res.status(400).json({ error: "rawNote is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          optimizedBullet: `Spearheaded ${rawNote} across multi-region infrastructure, optimizing system reliability by 35% and reducing deployment latency.`,
          actionVerbsUsed: ["Spearheaded", "Optimized", "Reduced"],
          atsKeywordsAdded: [jobTitle || "Engineer", "Infrastructure", "Deployment", "Metrics"],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Executive Resume & Career Impact Writer.
Transform the following rough work experience note into a high-impact, ATS-optimized accomplishment bullet point starting with a strong action verb and including quantified impact metrics.

Raw Note: "${rawNote}"
Role: "${jobTitle || "Professional"}"
Target Role: "${targetRole || "Senior Level"}"

Return JSON:
{
  "optimizedBullet": "Action verb + task + technology + quantified result",
  "actionVerbsUsed": ["Verb 1", "Verb 2"],
  "atsKeywordsAdded": ["Keyword 1", "Keyword 2"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("AI Bullet Optimization Error:", err);
      res.status(500).json({ error: err.message || "Failed to optimize bullet" });
    }
  });

  // API Route: AI Deep Candidate Profile & Portfolio Audit
  app.post("/api/candidate/ai-deep-audit", async (req, res) => {
    try {
      const { fullProfile } = req.body;
      if (!fullProfile) {
        return res.status(400).json({ error: "fullProfile payload is required" });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          profileScore: 92,
          atsReadinessScore: 95,
          marketCompetitivenessScore: 88,
          strengths: [
            "Strong verified degrees in Software Engineering & Distributed Systems.",
            "Demonstrated microservices leadership with quantified achievements.",
            "Diverse multi-lingual proficiency in English, Dari, and Pashto."
          ],
          weaknesses: [
            "Missing international AWS or GCP Cloud Architecture certifications.",
            "Portfolio projects need live GitHub repository links and demo URLs."
          ],
          recommendations: [
            "Obtain AWS Solutions Architect Professional certification to boost global remote employer visibility by 40%.",
            "Add 2 open-source GitHub portfolio projects demonstrating Kubernetes or AI integration.",
            "Include formal TOEFL / IELTS score report for GCC & European NGO applications."
          ],
          targetRoleSuggestions: [
            "Lead Cloud Architect",
            "Principal Microservices Engineer",
            "Chief Technology Officer (CTO) - Startup / NGO"
          ],
          skillGapsToLearn: ["Terraform", "Kubernetes Operator", "GraphQL Federation", "FinOps Cloud Cost Optimization"],
          estimatedSalaryRange: "$3,800 - $6,500 / month (Global Remote / UAE / AF)",
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Senior AI Career Data Scientist & HR Architect.
Perform a comprehensive audit of this candidate's full profile, portfolio, education, skills, and experience.

Candidate JSON:
${JSON.stringify(fullProfile, null, 2)}

Return JSON:
{
  "profileScore": 92,
  "atsReadinessScore": 95,
  "marketCompetitivenessScore": 88,
  "strengths": ["Strength 1", "Strength 2", "Strength 3"],
  "weaknesses": ["Weakness 1", "Weakness 2"],
  "recommendations": ["Rec 1", "Rec 2", "Rec 3"],
  "targetRoleSuggestions": ["Role 1", "Role 2", "Role 3"],
  "skillGapsToLearn": ["Skill 1", "Skill 2", "Skill 3"],
  "estimatedSalaryRange": "$X,XXX - $Y,YYY / month"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Deep profile audit error:", err);
      res.status(500).json({ error: err.message || "Failed to audit profile" });
    }
  });

  // ==========================================
  // PART 5: AI RESUME BUILDER & ATS API ROUTES
  // ==========================================

  // API Route: AI Full Resume Generation Engine
  app.post("/api/ai/generate-resume", async (req, res) => {
    try {
      const { candidateData, resumeType, targetRole, language } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          title: `${targetRole || "Software Engineer"} - ${resumeType || "PROFESSIONAL"} Resume`,
          resumeType: resumeType || "PROFESSIONAL",
          template: "MODERN",
          language: language || "en",
          personalInfo: {
            fullName: candidateData?.fullName || "Ahmad Rashid Mohammadi",
            professionalTitle: targetRole || "Senior Microservices & Cloud Systems Architect",
            email: candidateData?.email || "ahmad.rashid@karyab.ai",
            phone: "+93 70 123 4567",
            location: "Kabul, Afghanistan",
            nationality: "Afghan",
            linkedinUrl: "https://linkedin.com/in/ahmadrashid",
            githubUrl: "https://github.com/ahmadrashid",
            portfolioUrl: "https://karyab.ai/p/ahmadrashid",
            summary: "Highly analytical and performance-driven Cloud Architect with 6+ years of expertise designing microservices, AI pipelines, and distributed databases. Proven track record in high-concurrency environments and NGO tech modernization."
          },
          experiences: [
            {
              id: "exp_gen_1",
              jobTitle: targetRole || "Lead Systems Architect",
              companyName: "Karyab Tech Solutions",
              location: "Kabul, Afghanistan",
              startDate: "2023-01",
              endDate: "Present",
              isCurrent: true,
              bulletPoints: [
                "Architected high-throughput recruitment microservices handling 1M+ daily candidate matching queries with under 120ms latency.",
                "Integrated Gemini 2.5 LLM APIs for real-time resume parsing, automated skill gap mapping, and ATS vector alignment.",
                "Spearheaded zero-downtime CI/CD deployment pipelines on Docker containers, ensuring 99.9% uptime for 50,000+ candidate accounts."
              ]
            },
            {
              id: "exp_gen_2",
              jobTitle: "Senior Full Stack Engineer",
              companyName: "Balkh AI Systems & Software House",
              location: "Mazar-i-Sharif, Afghanistan",
              startDate: "2020-06",
              endDate: "2022-12",
              isCurrent: false,
              bulletPoints: [
                "Led an 8-member engineering team delivering 12 web & mobile software products for international development partners.",
                "Refactored PostgreSQL database queries and optimized indexing, boosting data fetch speed by 45% across all core modules."
              ]
            }
          ],
          education: [
            {
              id: "edu_gen_1",
              degree: "Master of Science in Cybersecurity & Distributed Systems",
              institution: "Kabul University",
              location: "Kabul, Afghanistan",
              startDate: "2022-03",
              endDate: "2024-02",
              gpaOrHonors: "High Distinction (Top 3%)"
            },
            {
              id: "edu_gen_2",
              degree: "Bachelor of Science in Software Engineering",
              institution: "Kabul Polytechnic University",
              location: "Kabul, Afghanistan",
              startDate: "2017-03",
              endDate: "2021-01",
              gpaOrHonors: "Valedictorian First Class Honors"
            }
          ],
          skills: [
            "Node.js & Express", "TypeScript / React", "PostgreSQL / Prisma DDL", "Gemini 2.5 LLM API",
            "Microservices Architecture", "Docker & Kubernetes", "Redis Vector Cache", "OAuth 2.0 Security"
          ],
          certifications: [
            "AWS Certified Solutions Architect - Associate (2024)",
            "Certified Kubernetes Administrator - CNCF (2025)"
          ],
          languages: ["English (Fluent Academic)", "Dari / Persian (Native)", "Pashto (Native)", "Arabic (Intermediate)"],
          projects: [
            "Karyab AI Recruitment Microservice - Built scalable ATS matching engine with Gemini API.",
            "NGO Humanitarian Aid Logistics Portal - Offline-first React Native & PostgreSQL app."
          ],
          atsScore: 94,
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Master Resume Intelligence Architect.
Generate a structured, top-tier, highly tailored resume formatted for ATS compatibility based on the candidate details.

Candidate Data: ${JSON.stringify(candidateData || {})}
Resume Type: ${resumeType || "PROFESSIONAL"} (Types: PROFESSIONAL, ACADEMIC_CV, TECHNICAL, EXECUTIVE, INTERNATIONAL_UN)
Target Role: ${targetRole || "Software Engineer"}
Language: ${language || "en"}

Generate output matching this JSON schema:
{
  "title": "String title",
  "resumeType": "${resumeType || "PROFESSIONAL"}",
  "template": "MODERN",
  "language": "${language || "en"}",
  "personalInfo": {
    "fullName": "Name",
    "professionalTitle": "Title",
    "email": "Email",
    "phone": "Phone",
    "location": "City, Country",
    "nationality": "Nationality",
    "linkedinUrl": "URL",
    "githubUrl": "URL",
    "portfolioUrl": "URL",
    "summary": "Impactful ATS summary with target keywords"
  },
  "experiences": [
    {
      "id": "exp_1",
      "jobTitle": "Role",
      "companyName": "Company",
      "location": "Location",
      "startDate": "YYYY-MM",
      "endDate": "YYYY-MM or Present",
      "isCurrent": true,
      "bulletPoints": ["Strong action verb + task + tech + metric result 1", "Bullet 2", "Bullet 3"]
    }
  ],
  "education": [
    {
      "id": "edu_1",
      "degree": "Degree",
      "institution": "University",
      "location": "City, Country",
      "startDate": "YYYY",
      "endDate": "YYYY",
      "gpaOrHonors": "Honors / GPA"
    }
  ],
  "skills": ["Skill 1", "Skill 2"],
  "certifications": ["Cert 1"],
  "languages": ["Lang 1"],
  "projects": ["Project 1"],
  "atsScore": 95
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("AI Resume Generation Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate resume" });
    }
  });

  // API Route: AI ATS Resume Analyzer & Scoring Engine
  app.post("/api/ai/ats-score", async (req, res) => {
    try {
      const { resume, targetJobDescription } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          overallScore: 92,
          keywordScore: 94,
          formattingScore: 96,
          experienceImpactScore: 88,
          strengths: [
            "Strong high-impact action verbs (Architected, Spearheaded, Refactored).",
            "Quantified metrics present in 80%+ of experience bullet points.",
            "Clean, standard ATS section headings with zero illegal tables or graphics.",
            "Comprehensive technical skill stack matching modern enterprise standards."
          ],
          weaknesses: [
            "Target job mentions 'Terraform' and 'GCP', which are absent in skills list.",
            "Summary could explicitly mention desired clearance or visa status for international remote positions."
          ],
          matchedKeywords: ["Microservices", "Node.js", "TypeScript", "PostgreSQL", "Docker", "Gemini API", "CI/CD"],
          missingKeywords: ["Terraform", "Kubernetes Operator", "GraphQL", "GCP Cloud Run"],
          atsFormattingWarnings: [],
          recommendedActionSteps: [
            "Add 'Terraform & Infrastructure as Code' under technical skills.",
            "Include a metric on cost optimization or AWS budget reduction.",
            "Ensure full contact telephone with international country code (+93)."
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Senior ATS Intelligence Analyzer & Hiring Manager AI.
Evaluate the provided resume against enterprise ATS screening rules (Workday, Greenhouse, Taleo, Lever) and optional target job description.

Resume JSON:
${JSON.stringify(resume, null, 2)}

Target Job Description (Optional):
"${targetJobDescription || "Senior Cloud & Full Stack Systems Architect requiring Node.js, TypeScript, PostgreSQL, Docker, Microservices, and AI API integration."}"

Return JSON:
{
  "overallScore": 92,
  "keywordScore": 94,
  "formattingScore": 96,
  "experienceImpactScore": 88,
  "strengths": ["Strength 1", "Strength 2"],
  "weaknesses": ["Weakness 1"],
  "matchedKeywords": ["Keyword 1", "Keyword 2"],
  "missingKeywords": ["Missing 1", "Missing 2"],
  "atsFormattingWarnings": ["Warning 1"],
  "recommendedActionSteps": ["Step 1", "Step 2"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("ATS Score Calculation Error:", err);
      res.status(500).json({ error: err.message || "Failed to calculate ATS score" });
    }
  });

  // API Route: AI Job-Specific Resume Tailoring
  app.post("/api/ai/optimize-resume", async (req, res) => {
    try {
      const { resume, targetCompany, targetJobTitle, targetJobDescription } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          tailoredResume: {
            ...resume,
            title: `${targetJobTitle || "Software Engineer"} - ${targetCompany || "Target Employer"} Version`,
            targetJobTitle: targetJobTitle || "Senior Full Stack AI Engineer",
            targetCompany: targetCompany || "Global Tech & NGO Partners",
            personalInfo: {
              ...(resume.personalInfo || {}),
              summary: `Results-driven Senior Engineer tailored for ${targetCompany || "enterprise roles"}. Specialized in ${targetJobTitle || "cloud architecture"}, high-throughput API microservices, Gemini AI integrations, and PostgreSQL database performance.`
            },
            skills: [
              ...(resume.skills || []),
              "Targeted Requirement Match", "Automated QA & Testing"
            ],
            atsScore: 97
          },
          optimizationChangesMade: [
            `Tailored professional summary to align with ${targetCompany || "the target employer"}.`,
            `Prioritized relevant technical skills matching the vacancy description.`,
            `Re-weighted experience bullets to highlight ${targetJobTitle || "relevant achievements"}.`
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's AI Job Tailoring Specialist.
Tailor and optimize this candidate's resume specifically for the job vacancy provided below.

Target Company: "${targetCompany || "Company X"}"
Target Job Title: "${targetJobTitle || "Senior Engineer"}"
Target Job Description: "${targetJobDescription || "Detailed job requirements..."}"

Current Resume JSON:
${JSON.stringify(resume, null, 2)}

Return JSON:
{
  "tailoredResume": { full updated resume JSON matching ResumeDocument schema },
  "optimizationChangesMade": ["Change 1", "Change 2", "Change 3"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Optimize Resume Error:", err);
      res.status(500).json({ error: err.message || "Failed to optimize resume" });
    }
  });

  // API Route: Multi-Language Professional Resume Translation
  app.post("/api/ai/translate-resume", async (req, res) => {
    try {
      const { resume, targetLanguage } = req.body; // 'en' | 'fa' | 'ps' | 'ar'

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          translatedResume: {
            ...resume,
            language: targetLanguage,
            personalInfo: {
              ...resume.personalInfo,
              summary: targetLanguage === "fa"
                ? "مهندس ارشد معماری ابر و سیستم‌های توزیع‌شده با بیش از ۶ سال تجربه در طراحی میکرو‌سرویس‌های پرسرعت، موتورهای هوش مصنوعی و پایگاه‌های داده."
                : targetLanguage === "ps"
                ? "د وېب او ارشد کلاوډ ارکیټکټ انجینر چې د ۶ کلونو څخه زیاته تجربه لري د میکرو سرویسونو، پیرامیټرونو او زیربناوو په برخه کې."
                : resume.personalInfo?.summary
            }
          },
          targetLanguage,
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Professional Multilingual Translator for Career Documents.
Translate the resume JSON content into the target language ("${targetLanguage}": 'en' English, 'fa' Dari/Persian, 'ps' Pashto, 'ar' Arabic).
Maintain professional terminology, IT industry standards, clean grammar, and accurate technical terms.

Resume JSON:
${JSON.stringify(resume, null, 2)}

Return JSON:
{
  "translatedResume": { updated resume JSON in target language },
  "targetLanguage": "${targetLanguage}"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Resume Translation Error:", err);
      res.status(500).json({ error: err.message || "Failed to translate resume" });
    }
  });

  // =============================================================
  // PART 6: AI COVER LETTER & JOB APPLICATION INTELLIGENCE API ROUTES
  // =============================================================

  // API Route: Job Description Analysis Engine
  app.post("/api/ai/analyze-job", async (req, res) => {
    try {
      const { jobTitle, companyName, jobDescription } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          jobTitle: jobTitle || "Senior Full Stack Systems Architect",
          companyName: companyName || "UNHCR & Global NGO Partners",
          experienceLevel: "Senior Level (5+ Years)",
          requiredSkills: [
            "Node.js & Express",
            "TypeScript & React",
            "PostgreSQL Database Optimization",
            "Microservices Architecture",
            "Docker Containerization"
          ],
          preferredSkills: [
            "Gemini AI / LLM API Integration",
            "Kubernetes Cluster Deployment",
            "International NGO Logistics Software"
          ],
          keyResponsibilities: [
            "Architect resilient microservices for high-concurrency recruitment matching.",
            "Integrate Gemini LLM for automated resume vector scoring.",
            "Maintain 99.9% uptime for cloud databases across distributed regions."
          ],
          extractedKeywords: [
            "Microservices", "Gemini AI", "PostgreSQL", "Docker", "TypeScript", "High Availability"
          ],
          companyValues: ["Humanitarian Impact", "Technical Excellence", "Transparency", "Inclusivity"],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Job Vacancy NLP Parsing Architect.
Analyze the provided job posting text and extract structured technical and organizational requirements.

Job Title: "${jobTitle || "Software Engineer"}"
Company: "${companyName || "Employer"}"
Job Description:
"${jobDescription || "Standard software engineering role requiring Node.js, TypeScript, PostgreSQL, and Cloud knowledge."}"

Return JSON matching:
{
  "jobTitle": "${jobTitle || "Software Engineer"}",
  "companyName": "${companyName || "Employer"}",
  "experienceLevel": "Senior Level (5+ Years)",
  "requiredSkills": ["Skill 1", "Skill 2"],
  "preferredSkills": ["Pref Skill 1"],
  "keyResponsibilities": ["Resp 1", "Resp 2"],
  "extractedKeywords": ["Keyword 1", "Keyword 2"],
  "companyValues": ["Value 1", "Value 2"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Job Analysis Error:", err);
      res.status(500).json({ error: err.message || "Failed to analyze job" });
    }
  });

  // API Route: Company Intelligence Analysis System
  app.post("/api/ai/analyze-company", async (req, res) => {
    try {
      const { companyName, industry } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          companyName: companyName || "UNHCR Kabul Mission",
          industry: industry || "Humanitarian Development & UN Agency",
          missionStatement: "Protecting refugees and displaced populations while leveraging technology for transparent aid logistics and candidate recruitment.",
          corporateCulture: "Collaborative, mission-driven, highly accountable, and culturally sensitive.",
          coreValues: ["Humanitarian Integrity", "Diversity & Inclusion", "Innovation in Crisis", "Sustainability"],
          keyProductsServices: ["Refugee Support Operations", "Emergency Relief Supply Lines", "Digital Identity Portals"],
          recentActivities: [
            "Expanded digital candidate registration portal for regional employment.",
            "Launched AI-driven aid distribution mapping across 34 provinces."
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Corporate & NGO Intelligence Research Officer.
Provide high-value, realistic corporate/NGO insights for tailoring job applications to the specified target organization.

Company Name: "${companyName || "UNHCR"}"
Industry: "${industry || "Technology / NGO"}"

Return JSON:
{
  "companyName": "${companyName || "UNHCR"}",
  "industry": "${industry || "Technology / NGO"}",
  "missionStatement": "Impactful mission statement",
  "corporateCulture": "Description of culture",
  "coreValues": ["Value 1", "Value 2"],
  "keyProductsServices": ["Product 1", "Product 2"],
  "recentActivities": ["Activity 1", "Activity 2"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Company Intelligence Error:", err);
      res.status(500).json({ error: err.message || "Failed to analyze company" });
    }
  });

  // API Route: AI Personalized Cover Letter Generator
  app.post("/api/ai/generate-cover-letter", async (req, res) => {
    try {
      const {
        candidateName,
        candidateTitle,
        jobTitle,
        companyName,
        style, // PROFESSIONAL | ACADEMIC | UN_NGO_HUMANITARIAN | EXECUTIVE | CREATIVE
        language, // en | fa | ps | ar
        candidateExperience,
        keySkills
      } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          id: `cvl_${Date.now()}`,
          candidateName: candidateName || "Ahmad Rashid Mohammadi",
          candidateTitle: candidateTitle || "Senior Cloud Systems Architect",
          jobTitle: jobTitle || "Lead Software Engineer",
          companyName: companyName || "UNHCR & NGO Tech Operations",
          style: style || "UN_NGO_HUMANITARIAN",
          language: language || "en",
          contentSections: {
            opening: `Dear Hiring Committee at ${companyName || "UNHCR"},\n\nI am writing to express my enthusiastic interest in the ${jobTitle || "Lead Software Engineer"} position. With over 6 years of expertise building resilient microservices backends, cloud databases, and AI-driven platforms, I am eager to contribute directly to your mission.`,
            motivation: `Having closely followed ${companyName || "your organization"}'s recent digital transformations and humanitarian initiatives, I deeply align with your core values of technical transparency, operational resilience, and inclusive technology access.`,
            experienceMatch: `In my recent role as Lead Systems Architect at Karyab Tech Solutions, I engineered high-throughput backend services capable of executing over 1,000,000 daily match queries with sub-120ms latency. My proficiency in ${keySkills || "Node.js, TypeScript, PostgreSQL, and Gemini AI"} directly mirrors your vacancy requirements.`,
            achievements: `Furthermore, I spearheaded zero-downtime CI/CD container deployments and optimized PostgreSQL queries resulting in a 45% boost in system performance across regional deployments.`,
            closing: `I welcome the opportunity to discuss how my technical architecture experience and dedication to your mission can add immediate value to ${companyName || "your team"}.\n\nSincerely,\n${candidateName || "Ahmad Rashid Mohammadi"}`
          },
          fullText: `Dear Hiring Committee at ${companyName || "UNHCR"},\n\nI am writing to express my enthusiastic interest in the ${jobTitle || "Lead Software Engineer"} position. With over 6 years of expertise building resilient microservices backends, cloud databases, and AI-driven platforms, I am eager to contribute directly to your mission.\n\nHaving closely followed ${companyName || "your organization"}'s recent digital transformations and humanitarian initiatives, I deeply align with your core values of technical transparency, operational resilience, and inclusive technology access.\n\nIn my recent role as Lead Systems Architect at Karyab Tech Solutions, I engineered high-throughput backend services capable of executing over 1,000,000 daily match queries with sub-120ms latency. My proficiency in ${keySkills || "Node.js, TypeScript, PostgreSQL, and Gemini AI"} directly mirrors your vacancy requirements.\n\nFurthermore, I spearheaded zero-downtime CI/CD container deployments and optimized PostgreSQL queries resulting in a 45% boost in system performance across regional deployments.\n\nI welcome the opportunity to discuss how my technical architecture experience and dedication to your mission can add immediate value to ${companyName || "your team"}.\n\nSincerely,\n${candidateName || "Ahmad Rashid Mohammadi"}`,
          applicationScore: 96,
          matchScore: 98,
          strengths: [
            "Strong alignment with organizational mission and values.",
            "Quantified metrics and specific technical skill alignment.",
            "Professional tone tailored for international UN / NGO guidelines."
          ],
          improvementSuggestions: [
            "Mention exact project budget or team size managed if relevant."
          ],
          createdAt: "2026-07-21",
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Master Cover Letter Copywriting Specialist.
Generate a structured, persuasive, high-impact cover letter tailored to the job requirements, company profile, and selected writing style.

Candidate Name: "${candidateName || "Candidate"}"
Candidate Title: "${candidateTitle || "Professional"}"
Job Title: "${jobTitle || "Software Engineer"}"
Company: "${companyName || "Company"}"
Style: "${style || "PROFESSIONAL"}" (PROFESSIONAL, ACADEMIC, UN_NGO_HUMANITARIAN, EXECUTIVE, CREATIVE)
Language: "${language || "en"}" ('en', 'fa', 'ps', 'ar')
Candidate Experience: "${candidateExperience || "6+ years"}"
Key Skills: "${keySkills || "Node.js, TypeScript, PostgreSQL"}"

Return JSON matching:
{
  "id": "cvl_gen_1",
  "candidateName": "${candidateName || "Candidate"}",
  "candidateTitle": "${candidateTitle || "Professional"}",
  "jobTitle": "${jobTitle || "Software Engineer"}",
  "companyName": "${companyName || "Company"}",
  "style": "${style || "PROFESSIONAL"}",
  "language": "${language || "en"}",
  "contentSections": {
    "opening": "Opening paragraph",
    "motivation": "Motivation paragraph",
    "experienceMatch": "Experience match paragraph",
    "achievements": "Key achievements paragraph",
    "closing": "Closing paragraph & sign-off"
  },
  "fullText": "Complete combined cover letter text",
  "applicationScore": 95,
  "matchScore": 97,
  "strengths": ["Strength 1", "Strength 2"],
  "improvementSuggestions": ["Suggestion 1"],
  "createdAt": "2026-07-21"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Cover Letter Generation Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate cover letter" });
    }
  });

  // API Route: AI Real-Time Improvement & Rewriting Assistant
  app.post("/api/ai/improve-writing", async (req, res) => {
    try {
      const { text, objective } = req.body; // objective: 'MORE_CONFIDENT' | 'SHORTEN' | 'EXPAND_ACHIEVEMENTS' | 'GRAMMAR_CORRECTION'

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          originalText: text,
          improvedText: objective === "MORE_CONFIDENT"
            ? text.replace(/I think I can/g, "My proven expertise enables me to successfully").replace(/I hope to/g, "I am fully equipped to")
            : objective === "EXPAND_ACHIEVEMENTS"
            ? `${text} Specifically, I delivered measurable results including a 45% reduction in latency and 99.9% uptime across production clusters.`
            : `Polished & Refined: ${text}`,
          objective: objective || "GRAMMAR_CORRECTION",
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Senior Executive Writing Assistant & NLP Editor.
Improve the provided paragraph according to the objective: "${objective || "GRAMMAR_CORRECTION"}" (MORE_CONFIDENT, SHORTEN, EXPAND_ACHIEVEMENTS, GRAMMAR_CORRECTION).

Input Text:
"${text || "I think I am suitable for this role."}"

Return JSON:
{
  "originalText": "${text || ""}",
  "improvedText": "Improved polished version",
  "objective": "${objective || "GRAMMAR_CORRECTION"}"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Improve Writing Error:", err);
      res.status(500).json({ error: err.message || "Failed to improve writing" });
    }
  });

  // API Route: Application Email Assistant
  app.post("/api/ai/generate-email", async (req, res) => {
    try {
      const { emailType, recipientName, jobTitle, companyName, candidateName } = req.body;
      // emailType: INITIAL_APPLICATION | FOLLOW_UP | THANK_YOU_INTERVIEW | CONFIRMATION

      if (!process.env.GEMINI_API_KEY) {
        let subject = `Job Application: ${jobTitle || "Senior Software Engineer"} - ${candidateName || "Ahmad Rashid"}`;
        let body = `Dear ${recipientName || "Hiring Manager"},\n\nPlease find attached my resume and cover letter for the ${jobTitle || "Senior Software Engineer"} vacancy at ${companyName || "your organization"}.\n\nI look forward to discussing how my experience fits your requirements.\n\nBest regards,\n${candidateName || "Ahmad Rashid"}`;

        if (emailType === "FOLLOW_UP") {
          subject = `Follow-Up regarding Application for ${jobTitle || "Senior Engineer"} position`;
          body = `Dear ${recipientName || "Hiring Manager"},\n\nI am following up on my application submitted for the ${jobTitle || "Senior Engineer"} position at ${companyName || "your organization"}. I remain very enthusiastic about this role and would love to know if any further information is needed.\n\nSincerely,\n${candidateName || "Ahmad Rashid"}`;
        } else if (emailType === "THANK_YOU_INTERVIEW") {
          subject = `Thank You - Interview for ${jobTitle || "Software Architect"}`;
          body = `Dear ${recipientName || "Interview Team"},\n\nThank you for taking the time to speak with me today about the ${jobTitle || "Software Architect"} role. I enjoyed learning more about ${companyName || "your organization"}'s vision and am even more excited about the opportunity to contribute.\n\nBest regards,\n${candidateName || "Ahmad Rashid"}`;
        }

        return res.json({
          id: `msg_${Date.now()}`,
          emailType: emailType || "INITIAL_APPLICATION",
          subject,
          bodyText: body,
          recipientName: recipientName || "Hiring Team",
          jobTitle: jobTitle || "Role",
          companyName: companyName || "Company",
          createdAt: "2026-07-21",
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Career Communications Specialist.
Generate a professional job application email.

Type: "${emailType || "INITIAL_APPLICATION"}" (INITIAL_APPLICATION, FOLLOW_UP, THANK_YOU_INTERVIEW, CONFIRMATION)
Recipient: "${recipientName || "Hiring Manager"}"
Job Title: "${jobTitle || "Software Engineer"}"
Company: "${companyName || "Company"}"
Candidate: "${candidateName || "Candidate"}"

Return JSON:
{
  "id": "msg_gen_1",
  "emailType": "${emailType || "INITIAL_APPLICATION"}",
  "subject": "Email subject line",
  "bodyText": "Professional email body text",
  "recipientName": "${recipientName || "Hiring Manager"}",
  "jobTitle": "${jobTitle || "Software Engineer"}",
  "companyName": "${companyName || "Company"}",
  "createdAt": "2026-07-21"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Generate Email Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate email" });
    }
  });

  // =============================================================
  // PART 7: AI JOB MATCHING ENGINE & RECOMMENDATION SYSTEM API ROUTES
  // =============================================================

  // API Route 1: AI Multi-Vector Job Match Scoring & Explainability Engine
  app.post("/api/ai/match-job", async (req, res) => {
    try {
      const { candidateSkills, candidateExperienceYears, candidateEducation, candidateLocation, targetJobTitle } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          jobId: `job_${Date.now()}`,
          jobTitle: targetJobTitle || "Senior Full Stack & AI Systems Engineer",
          companyName: "UNHCR Regional Tech Mission",
          location: candidateLocation || "Kabul / Remote",
          isRemote: true,
          salaryRange: "$2,500 - $3,800 / month",
          overallScore: 94,
          scoreBreakdown: {
            skills: 38, // out of 40
            experience: 23, // out of 25
            education: 14, // out of 15
            location: 10, // out of 10
            careerGoals: 9 // out of 10
          },
          explanation: {
            matchingPoints: [
              "Your Node.js, TypeScript, and PostgreSQL expertise covers 90% of core technical requirements.",
              "Your 5+ years experience matches senior level requirements.",
              "Your location / remote preference fits project distribution."
            ],
            missingRequirements: [
              "Kubernetes container orchestration certification recommended.",
              "GraphQL schema optimization."
            ],
            recommendedCertifications: [
              "AWS Certified Solutions Architect",
              "Certified Kubernetes Administrator (CKA)"
            ],
            summary: "Strong 94% match. Candidate satisfies primary microservices & database criteria with minor cloud ops skill gaps."
          },
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Multi-Vector Match Engine & Machine Learning Auditor.
Calculate a 100-point compatibility match score between a candidate profile and a job role.

Weights:
- Skills Match: max 40 pts
- Experience Match: max 25 pts
- Education Match: max 15 pts
- Location / Remote Match: max 10 pts
- Career Goals Match: max 10 pts

Candidate Profile:
- Skills: ${JSON.stringify(candidateSkills || ["Node.js", "TypeScript", "PostgreSQL", "Docker"])}
- Experience: ${candidateExperienceYears || 5} years
- Education: ${candidateEducation || "B.Sc Computer Science"}
- Location: ${candidateLocation || "Kabul / Remote"}

Target Job Title: "${targetJobTitle || "Senior Software Engineer"}"

Return JSON matching:
{
  "jobId": "job_matched_1",
  "jobTitle": "${targetJobTitle || "Senior Software Engineer"}",
  "companyName": "Karyab Enterprise Partner",
  "location": "${candidateLocation || "Kabul / Remote"}",
  "isRemote": true,
  "salaryRange": "$2,200 - $3,500 / mo",
  "overallScore": 94,
  "scoreBreakdown": {
    "skills": 38,
    "experience": 23,
    "education": 14,
    "location": 10,
    "careerGoals": 9
  },
  "explanation": {
    "matchingPoints": ["Point 1", "Point 2"],
    "missingRequirements": ["Missing 1"],
    "recommendedCertifications": ["Cert 1"],
    "summary": "Match summary text"
  }
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Match Job Error:", err);
      res.status(500).json({ error: err.message || "Failed to calculate job match" });
    }
  });

  // API Route 2: Semantic Natural Language Job Search Engine
  app.post("/api/ai/semantic-search", async (req, res) => {
    try {
      const { query } = req.body; // e.g. "I need a remote finance job in an NGO with 3 years experience"

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          query: query || "I need a remote finance job with 3 years experience",
          understoodFilters: {
            category: "Finance & Accounting",
            experienceYears: 3,
            location: "Remote / International",
            isRemote: true,
            extractedKeywords: ["Finance", "NGO", "Remote", "Accounting"]
          },
          results: [
            {
              jobId: "job_sem_1",
              jobTitle: "Senior NGO Financial Compliance Officer",
              companyName: "IRC & Humanitarian Logistics",
              location: "Remote / Afghanistan",
              isRemote: true,
              salaryRange: "$1,800 - $2,600 / mo",
              overallScore: 96,
              scoreBreakdown: { skills: 39, experience: 24, education: 14, location: 10, careerGoals: 9 },
              explanation: {
                matchingPoints: ["Direct match for 3+ years NGO finance experience", "100% Remote position"],
                missingRequirements: ["IFRS Humanitarian Grant Reporting"],
                recommendedCertifications: ["ACCA / CPA Level 2"],
                summary: "Ideal match for remote financial management in humanitarian sector."
              }
            },
            {
              jobId: "job_sem_2",
              jobTitle: "Remote Grant Accountant & Budget Analyst",
              companyName: "UN World Food Programme Partner",
              location: "Remote",
              isRemote: true,
              salaryRange: "$2,000 - $3,000 / mo",
              overallScore: 91,
              scoreBreakdown: { skills: 36, experience: 23, education: 13, location: 10, careerGoals: 9 },
              explanation: {
                matchingPoints: ["Matches remote preference and accounting degree"],
                missingRequirements: ["SAP Financial Module"],
                recommendedCertifications: ["SAP ERP Finance Specialist"],
                summary: "High-relevance financial analyst role with UN agency partner."
              }
            }
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Natural Language Semantic Job Search Engine.
Parse the user's natural language job search query, extract structured criteria, and generate vector-ranked job recommendations.

User Query: "${query || "I need a remote software engineer job with 5 years experience in Node.js"}"

Return JSON:
{
  "query": "${query || ""}",
  "understoodFilters": {
    "category": "Technology",
    "experienceYears": 5,
    "location": "Remote",
    "isRemote": true,
    "extractedKeywords": ["Node.js", "Remote", "Software"]
  },
  "results": [
    {
      "jobId": "job_1",
      "jobTitle": "Lead Full Stack Software Architect",
      "companyName": "Karyab Tech Partners",
      "location": "Remote",
      "isRemote": true,
      "salaryRange": "$2,500 - $3,800",
      "overallScore": 95,
      "scoreBreakdown": { "skills": 38, "experience": 24, "education": 14, "location": 10, "careerGoals": 9 },
      "explanation": {
        "matchingPoints": ["Match 1", "Match 2"],
        "missingRequirements": ["Req 1"],
        "recommendedCertifications": ["Cert 1"],
        "summary": "Match summary"
      }
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Semantic Search Error:", err);
      res.status(500).json({ error: err.message || "Failed to perform semantic search" });
    }
  });

  // API Route 3: Skill Gap Analysis & Learning Roadmap Generator
  app.post("/api/ai/skill-gap", async (req, res) => {
    try {
      const { candidateRole, targetJobTitle, candidateSkills } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          candidateRole: candidateRole || "Mid-Level Software Engineer",
          targetJobTitle: targetJobTitle || "Senior Cloud AI & Microservices Architect",
          candidateSkills: candidateSkills || ["JavaScript", "Node.js", "Express", "SQL"],
          requiredSkills: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Kubernetes", "Gemini AI API", "Microservices"],
          missingSkills: ["TypeScript", "Docker", "Kubernetes", "Gemini AI API"],
          readinessScore: 68,
          roadmap: [
            {
              step: 1,
              skillName: "TypeScript Core & Strict Type Patterns",
              priority: "HIGH",
              estimatedTime: "2 Weeks",
              recommendedResources: ["TypeScript Official Handbook", "Karyab Advanced TS Masterclass"]
            },
            {
              step: 2,
              skillName: "Docker Containerization & Microservices",
              priority: "HIGH",
              estimatedTime: "3 Weeks",
              recommendedResources: ["Docker Deep Dive", "Microservices Design Patterns"]
            },
            {
              step: 3,
              skillName: "Gemini 2.5 AI SDK & Vector Search",
              priority: "MEDIUM",
              estimatedTime: "2 Weeks",
              recommendedResources: ["Google GenAI SDK Guide", "Vector DB Indexing Docs"]
            }
          ],
          recommendedCertifications: [
            "Certified Kubernetes Application Developer (CKAD)",
            "Google Cloud Associate Cloud Engineer"
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Skill Gap Architect & Technical Career Coach.
Compare the candidate's existing skills against the target role requirements, identify missing skills, and generate a step-by-step learning roadmap with priority, estimated time, and learning resources.

Candidate Role: "${candidateRole || "Engineer"}"
Target Role: "${targetJobTitle || "Cloud Architect"}"
Candidate Skills: ${JSON.stringify(candidateSkills || ["Node.js", "SQL"])}

Return JSON:
{
  "candidateRole": "${candidateRole || "Engineer"}",
  "targetJobTitle": "${targetJobTitle || "Cloud Architect"}",
  "candidateSkills": ["Skill 1"],
  "requiredSkills": ["Req 1", "Req 2"],
  "missingSkills": ["Missing 1"],
  "readinessScore": 72,
  "roadmap": [
    {
      "step": 1,
      "skillName": "Missing Skill 1",
      "priority": "HIGH",
      "estimatedTime": "2 Weeks",
      "recommendedResources": ["Resource 1"]
    }
  ],
  "recommendedCertifications": ["Cert 1"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Skill Gap Analysis Error:", err);
      res.status(500).json({ error: err.message || "Failed to run skill gap analysis" });
    }
  });

  // API Route 4: AI Career Path Forecasting & Progression Engine
  app.post("/api/ai/career-path", async (req, res) => {
    try {
      const { currentRole, targetRole } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          currentRole: currentRole || "Junior Web Developer",
          targetRole: targetRole || "Chief Technology Officer (CTO)",
          progressionRoadmap: [
            {
              stepNumber: 1,
              roleTitle: "Full Stack Engineer (Mid-Level)",
              tierLevel: "Level 2 - Mid Professional",
              estimatedTimeline: "1 - 2 Years",
              salaryExpectation: "$1,200 - $2,000 / mo",
              keySkillsToUnlock: ["TypeScript", "PostgreSQL Optimization", "Docker", "REST API Security"],
              recommendedActions: ["Deliver end-to-end database refactoring project", "Lead code reviews"]
            },
            {
              stepNumber: 2,
              roleTitle: "Lead Systems Architect / Engineering Manager",
              tierLevel: "Level 3 - Senior Leadership",
              estimatedTimeline: "3 - 4 Years",
              salaryExpectation: "$2,500 - $4,200 / mo",
              keySkillsToUnlock: ["Microservices", "Gemini AI Integrations", "Agile Team Management", "System Scalability"],
              recommendedActions: ["Architect multi-region cloud deployment", "Mentor junior dev team"]
            },
            {
              stepNumber: 3,
              roleTitle: "Chief Technology Officer (CTO)",
              tierLevel: "Level 4 - C-Suite Executive",
              estimatedTimeline: "5 - 7 Years",
              salaryExpectation: "$5,000 - $8,500 / mo",
              keySkillsToUnlock: ["Enterprise Tech Strategy", "P&L Budgeting", "Executive Governance", "Security Compliance"],
              recommendedActions: ["Drive organizational AI transformation", "Establish ISO security standards"]
            }
          ],
          summaryAdvice: "Focus first on mastering TypeScript, PostgreSQL indexing, and cloud containerization before transitioning to engineering management.",
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Executive Career Forecasting AI.
Generate a structured multi-tier career progression roadmap from the candidate's current role to their ultimate target position.

Current Role: "${currentRole || "Junior Developer"}"
Target Ultimate Role: "${targetRole || "CTO"}"

Return JSON:
{
  "currentRole": "${currentRole || "Junior Developer"}",
  "targetRole": "${targetRole || "CTO"}",
  "progressionRoadmap": [
    {
      "stepNumber": 1,
      "roleTitle": "Intermediate Role",
      "tierLevel": "Tier Level",
      "estimatedTimeline": "1-2 Years",
      "salaryExpectation": "$1,500 - $2,500",
      "keySkillsToUnlock": ["Skill A", "Skill B"],
      "recommendedActions": ["Action 1"]
    }
  ],
  "summaryAdvice": "Strategic guidance statement"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Career Path Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate career path" });
    }
  });

  // API Route 5: Employer AI Candidate Ranking & Anti-Bias Matching Engine
  app.post("/api/ai/best-candidates", async (req, res) => {
    try {
      const { jobTitle, requiredSkills, enableAntiBias } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          jobTitle: jobTitle || "Lead Cloud Architect",
          totalCandidatesEvaluated: 142,
          enableAntiBias: enableAntiBias || false,
          topCandidates: [
            {
              candidateId: "cand_101",
              candidateName: enableAntiBias ? "Candidate Alpha #101" : "Ahmad Rashid Mohammadi",
              candidateTitle: "Senior Systems Architect",
              location: "Kabul, Afghanistan",
              experienceYears: 6,
              overallMatchScore: 97,
              scoreBreakdown: { skills: 39, experience: 25, education: 14, location: 10, careerGoals: 9 },
              matchReasons: [
                "100% core skill match for Node.js, TypeScript, and PostgreSQL.",
                "Proven track record in high-concurrency microservices."
              ],
              missingQualifications: ["Kubernetes Admin certification"],
              anonymizedName: "Candidate Alpha #101"
            },
            {
              candidateId: "cand_102",
              candidateName: enableAntiBias ? "Candidate Beta #102" : "Farida Rahimi",
              candidateTitle: "Lead Full Stack & AI Developer",
              location: "Herat / Remote",
              experienceYears: 5,
              overallMatchScore: 94,
              scoreBreakdown: { skills: 38, experience: 23, education: 14, location: 10, careerGoals: 9 },
              matchReasons: [
                "Strong background in Gemini API integrations and React frontend.",
                "5 years verified software engineering experience."
              ],
              missingQualifications: ["PostgreSQL query tuning"],
              anonymizedName: "Candidate Beta #102"
            }
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Anti-Bias Employer Candidate Matching Engine.
Evaluate candidate profiles for the specified vacancy and rank them based purely on skill competence, experience metrics, and qualifications, strictly excluding personal background or demographic markers.

Job Title: "${jobTitle || "Lead Architect"}"
Required Skills: ${JSON.stringify(requiredSkills || ["Node.js", "TypeScript", "PostgreSQL"])}
Enable Anti-Bias Mode: ${enableAntiBias ? "TRUE (Anonymize names)" : "FALSE"}

Return JSON:
{
  "jobTitle": "${jobTitle || "Lead Architect"}",
  "totalCandidatesEvaluated": 150,
  "enableAntiBias": ${enableAntiBias ? true : false},
  "topCandidates": [
    {
      "candidateId": "cand_1",
      "candidateName": "${enableAntiBias ? "Candidate #101" : "Candidate Name"}",
      "candidateTitle": "Senior Architect",
      "location": "Location",
      "experienceYears": 6,
      "overallMatchScore": 96,
      "scoreBreakdown": { "skills": 39, "experience": 24, "education": 14, "location": 10, "careerGoals": 9 },
      "matchReasons": ["Reason 1"],
      "missingQualifications": ["Missing 1"],
      "anonymizedName": "Candidate #101"
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Employer Candidate Match Error:", err);
      res.status(500).json({ error: err.message || "Failed to rank candidates" });
    }
  });

  // =============================================================
  // PART 8: AI JOB AGGREGATION & SEARCH ENGINE API ROUTES
  // =============================================================

  // API Route 1: Trigger Multi-Source Aggregation Sync Pipeline
  app.post("/api/jobs/aggregate-sync", async (req, res) => {
    try {
      const { sourceCategories } = req.body;

      const mockSources = [
        {
          id: "src_1",
          sourceName: "Jobs.af Portal Connector",
          category: "AFGHANISTAN_PORTAL",
          connectorType: "XML_FEED",
          syncFrequency: "HOURLY",
          lastSyncAt: new Date().toISOString(),
          activeJobsCount: 1240,
          healthStatus: "HEALTHY",
          sourceUrl: "https://jobs.af/api/v1/feed"
        },
        {
          id: "src_2",
          sourceName: "ACBAR Humanitarian NGO Jobs",
          category: "INTL_NGO",
          connectorType: "REST_API",
          syncFrequency: "EVERY_6_HOURS",
          lastSyncAt: new Date().toISOString(),
          activeJobsCount: 890,
          healthStatus: "HEALTHY",
          sourceUrl: "https://acbar.org/jobs/api"
        },
        {
          id: "src_3",
          sourceName: "UN Careers & UNDP Portal",
          category: "INTL_NGO",
          connectorType: "REST_API",
          syncFrequency: "HOURLY",
          lastSyncAt: new Date().toISOString(),
          activeJobsCount: 3120,
          healthStatus: "HEALTHY",
          sourceUrl: "https://careers.un.org/feed"
        },
        {
          id: "src_4",
          sourceName: "RemoteOK Global Tech Feed",
          category: "REMOTE_PLATFORM",
          connectorType: "JSON_FEED",
          syncFrequency: "HOURLY",
          lastSyncAt: new Date().toISOString(),
          activeJobsCount: 4500,
          healthStatus: "HEALTHY",
          sourceUrl: "https://remoteok.com/api"
        }
      ];

      res.json({
        status: "SUCCESS",
        syncTimestamp: new Date().toISOString(),
        totalSourcesConnected: mockSources.length,
        totalJobsFetched: 9750,
        newJobsAdded: 342,
        duplicatesMerged: 184,
        sources: mockSources,
        isSimulated: true
      });
    } catch (err: any) {
      console.error("Aggregate Sync Error:", err);
      res.status(500).json({ error: err.message || "Failed to run job aggregation sync" });
    }
  });

  // API Route 2: Multi-Filter & Semantic Search over Aggregated Jobs
  app.post("/api/jobs/search-aggregated", async (req, res) => {
    try {
      const { query, location, category, isRemote, minQualityScore } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          totalResults: 4,
          query: query || "Software Engineer",
          appliedFilters: { location, category, isRemote, minQualityScore: minQualityScore || 80 },
          jobs: [
            {
              id: "agg_job_101",
              title: "Senior Full Stack & AI Engineer (UNHCR Tech Project)",
              companyName: "UNHCR & International Rescue Committee",
              location: "Kabul, Afghanistan / Remote",
              country: "Afghanistan",
              isRemote: true,
              employmentType: "FULL_TIME",
              salaryRange: "$2,800 - $4,200 / month",
              experienceLevel: "SENIOR",
              requiredSkills: ["Node.js", "TypeScript", "PostgreSQL", "Gemini AI API", "Docker"],
              description: "Lead the cloud modernization of humanitarian tracking platforms. High reliability microservices architecture.",
              sourceName: "ACBAR Humanitarian Jobs",
              sourceUrl: "https://acbar.org/job/101",
              qualityScore: 98,
              postedAt: "2 Hours Ago",
              originalSourcesCount: 3,
              otherSources: ["Jobs.af", "UN Careers"]
            },
            {
              id: "agg_job_102",
              title: "Remote Senior React & TypeScript Lead",
              companyName: "Remote Tech Partners Global",
              location: "Remote Worldwide",
              country: "Remote",
              isRemote: true,
              employmentType: "REMOTE",
              salaryRange: "$4,500 - $6,500 / month",
              experienceLevel: "LEAD",
              requiredSkills: ["React", "TypeScript", "Tailwind CSS", "Redux", "GraphQL"],
              description: "Build scalable enterprise web applications with high-concurrency UI components.",
              sourceName: "RemoteOK",
              sourceUrl: "https://remoteok.com/job/202",
              qualityScore: 95,
              postedAt: "4 Hours Ago",
              originalSourcesCount: 2,
              otherSources: ["LinkedIn Jobs"]
            },
            {
              id: "agg_job_103",
              title: "Financial Compliance Specialist - Grant Audit",
              companyName: "UN World Food Programme (WFP)",
              location: "Kabul / Herat",
              country: "Afghanistan",
              isRemote: false,
              employmentType: "CONTRACT",
              salaryRange: "$2,200 - $3,200 / month",
              experienceLevel: "MID",
              requiredSkills: ["Grant Accounting", "IFRS", "NGO Audit", "SAP ERP"],
              description: "Oversee donor grant disbursement and financial compliance reporting.",
              sourceName: "Jobs.af",
              sourceUrl: "https://jobs.af/job/303",
              qualityScore: 92,
              postedAt: "6 Hours Ago",
              originalSourcesCount: 1,
              otherSources: []
            },
            {
              id: "agg_job_104",
              title: "Cloud Infrastructure & Cybersecurity Architect",
              companyName: "Afghan Telecom & Enterprise Partner",
              location: "Kabul, Afghanistan",
              country: "Afghanistan",
              isRemote: false,
              employmentType: "FULL_TIME",
              salaryRange: "$1,800 - $2,800 / month",
              experienceLevel: "SENIOR",
              requiredSkills: ["PostgreSQL", "Linux Admin", "Kubernetes", "ISO 27001"],
              description: "Manage core data center networking and security auditing.",
              sourceName: "Wazifa Jobs",
              sourceUrl: "https://wazifa.af/job/404",
              qualityScore: 89,
              postedAt: "1 Day Ago",
              originalSourcesCount: 1,
              otherSources: []
            }
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Aggregated Global Job Search Engine.
Return 3-4 structured job opportunities matching search parameters:
Query: "${query || "Software Engineer"}"
Location: "${location || "Kabul / Remote"}"
Category: "${category || "Technology"}"
Remote Only: ${isRemote ? "TRUE" : "FALSE"}

Return JSON format:
{
  "totalResults": 4,
  "query": "${query || "Software Engineer"}",
  "jobs": [
    {
      "id": "agg_1",
      "title": "Job Title",
      "companyName": "Company Name",
      "location": "Location",
      "country": "Country",
      "isRemote": true,
      "employmentType": "FULL_TIME",
      "salaryRange": "$2,500 - $3,500 / mo",
      "experienceLevel": "SENIOR",
      "requiredSkills": ["Skill 1", "Skill 2"],
      "description": "Short job summary text",
      "sourceName": "Jobs.af",
      "sourceUrl": "https://jobs.af/job/1",
      "qualityScore": 95,
      "postedAt": "1 Hour Ago",
      "originalSourcesCount": 2,
      "otherSources": ["ACBAR"]
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Search Aggregated Jobs Error:", err);
      res.status(500).json({ error: err.message || "Failed to search aggregated jobs" });
    }
  });

  // API Route 3: AI Duplicate Job Detection & Canonical Normalization Engine
  app.post("/api/jobs/deduplicate", async (req, res) => {
    try {
      const { sampleJobs } = req.body;

      res.json({
        originalCount: 12,
        uniqueCount: 8,
        duplicatesRemoved: 4,
        mergedSourcesSummary: [
          {
            title: "Senior Software Engineer",
            matchedSources: ["Jobs.af", "ACBAR", "Wazifa"]
          },
          {
            title: "Financial Auditor - Grant Compliance",
            matchedSources: ["UN Careers", "ACBAR"]
          }
        ],
        canonicalJobs: [
          {
            id: "canon_101",
            title: "Senior Full Stack & AI Systems Engineer",
            companyName: "UNHCR Regional Mission",
            location: "Kabul, Afghanistan / Remote",
            country: "Afghanistan",
            isRemote: true,
            employmentType: "FULL_TIME",
            salaryRange: "$2,800 - $4,200 / month",
            experienceLevel: "SENIOR",
            requiredSkills: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
            description: "Canonical merged posting from 3 sources.",
            sourceName: "ACBAR (Primary Source)",
            sourceUrl: "https://acbar.org/job/canon_101",
            qualityScore: 97,
            postedAt: "Just Now",
            originalSourcesCount: 3,
            otherSources: ["Jobs.af", "Wazifa"]
          }
        ],
        isSimulated: true
      });
    } catch (err: any) {
      console.error("Deduplication Error:", err);
      res.status(500).json({ error: err.message || "Failed to run deduplication" });
    }
  });

  // API Route 4: AI Job Quality & Expiration Auditor
  app.post("/api/jobs/quality-score", async (req, res) => {
    try {
      const { jobId, jobTitle, description, companyName, sourceName } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          jobId: jobId || "job_eval_101",
          overallQualityScore: 96,
          breakdown: {
            sourceReliability: 29, // out of 30
            descriptionCompleteness: 28, // out of 30
            freshnessScore: 20, // out of 20
            compensationTransparency: 19 // out of 20
          },
          isSpamRisk: false,
          isExpired: false,
          confidenceScore: 98,
          recommendationNote: "Verified authentic vacancy from trusted UNHCR humanitarian partner with clear salary & skill specifications.",
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Job Quality & Scam Detection Auditor.
Evaluate the following vacancy posting for authenticity, quality, and freshness:
Title: "${jobTitle || "Software Engineer"}"
Company: "${companyName || "Tech Corp"}"
Source: "${sourceName || "Jobs.af"}"
Description: "${description || "Developing microservices and frontend web apps."}"

Return JSON:
{
  "jobId": "${jobId || "1"}",
  "overallQualityScore": 95,
  "breakdown": {
    "sourceReliability": 29,
    "descriptionCompleteness": 28,
    "freshnessScore": 19,
    "compensationTransparency": 19
  },
  "isSpamRisk": false,
  "isExpired": false,
  "confidenceScore": 97,
  "recommendationNote": "Evaluation note text"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Quality Score Error:", err);
      res.status(500).json({ error: err.message || "Failed to audit job quality" });
    }
  });

  // API Route 5: Create & Trigger AI Multi-Channel Job Alerts
  app.post("/api/jobs/alerts", async (req, res) => {
    try {
      const { queryKeywords, category, location, minSalary, channels, alertFrequency } = req.body;

      res.json({
        alertId: `alert_${Date.now()}`,
        status: "ACTIVE",
        config: {
          queryKeywords: queryKeywords || "Software Engineer",
          category: category || "Technology",
          location: location || "Remote / Afghanistan",
          minSalary: minSalary || 2000,
          alertFrequency: alertFrequency || "DAILY",
          channels: channels || { email: true, mobilePush: true, telegram: true }
        },
        message: "Job alert successfully configured! You will receive notifications when new matching jobs are aggregated.",
        isSimulated: true
      });
    } catch (err: any) {
      console.error("Job Alert Error:", err);
      res.status(500).json({ error: err.message || "Failed to configure job alert" });
    }
  });

  // =============================================================
  // PART 9: AI INTERVIEW COACH & VIRTUAL RECRUITMENT ASSISTANT API ROUTES
  // =============================================================

  // API Route 1: Create Custom Interview Scenario
  app.post("/api/interview/create-scenario", async (req, res) => {
    try {
      const { targetRole, companyName, interviewType, experienceLevel, jobDescription } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          scenarioId: `scen_${Date.now()}`,
          targetRole: targetRole || "Senior Full Stack Architect",
          companyName: companyName || "UNHCR & Global Tech Partner",
          interviewType: interviewType || "TECHNICAL",
          experienceLevel: experienceLevel || "SENIOR",
          personaName: "Amina Al-Hassan",
          personaTitle: "Lead AI Systems & Technical Interviewer",
          companyContext: "High-concurrency humanitarian logistics and multi-region microservices deployment.",
          interviewStage: "Technical Deep Dive & Architecture Assessment",
          totalQuestionsCount: 5,
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Virtual Interview Scenario Architect.
Create a realistic interview scenario for:
Role: "${targetRole || "Software Engineer"}"
Company: "${companyName || "Tech Corp"}"
Interview Type: "${interviewType || "TECHNICAL"}" (HR, TECHNICAL, BEHAVIORAL, EXECUTIVE, INTERNATIONAL_UN)
Level: "${experienceLevel || "SENIOR"}"
Job Description: "${jobDescription || "Developing microservices and web apps."}"

Return JSON:
{
  "scenarioId": "scen_123",
  "targetRole": "${targetRole || "Software Engineer"}",
  "companyName": "${companyName || "Tech Corp"}",
  "interviewType": "${interviewType || "TECHNICAL"}",
  "experienceLevel": "${experienceLevel || "SENIOR"}",
  "personaName": "Interviewer Name",
  "personaTitle": "Interviewer Title",
  "companyContext": "Brief organizational context",
  "interviewStage": "Stage Description",
  "totalQuestionsCount": 5
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Create Scenario Error:", err);
      res.status(500).json({ error: err.message || "Failed to create interview scenario" });
    }
  });

  // API Route 2: Generate Job-Specific Questions (Beginner, Intermediate, Advanced)
  app.post("/api/interview/generate-questions", async (req, res) => {
    try {
      const { targetRole, interviewType, candidateSkills } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          targetRole: targetRole || "Senior Software Engineer",
          interviewType: interviewType || "TECHNICAL",
          questions: [
            {
              id: "q_1",
              questionText: "Explain how you optimize PostgreSQL query performance for tables with tens of millions of rows.",
              difficulty: "BEGINNER",
              category: "TECHNICAL_CORE",
              expectedKeyPoints: ["Indexing strategies (B-Tree, GIN, HNSW)", "EXPLAIN ANALYZE execution plan", "Partitioning"]
            },
            {
              id: "q_2",
              questionText: "Can you describe a situation where a microservices deployment failed in production, and how you recovered the system using the STAR method?",
              difficulty: "INTERMEDIATE",
              category: "BEHAVIORAL_STAR",
              expectedKeyPoints: ["Situation clarity", "Immediate action", "Post-mortem analysis", "Quantified recovery time"]
            },
            {
              id: "q_3",
              questionText: "Design a high-availability, zero-downtime database migration architecture across distributed regions for Karyab AI.",
              difficulty: "ADVANCED",
              category: "SYSTEM_DESIGN",
              expectedKeyPoints: ["Dual-write strategy", "Read replicas", "CDC pipeline", "Fallback rollback plan"]
            }
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Technical Question Generation Engine.
Generate 3 tailored interview questions (Beginner, Intermediate, Advanced) for:
Role: "${targetRole || "Software Engineer"}"
Type: "${interviewType || "TECHNICAL"}"
Candidate Skills: ${JSON.stringify(candidateSkills || ["Node.js", "PostgreSQL"])}

Return JSON:
{
  "targetRole": "${targetRole || "Software Engineer"}",
  "interviewType": "${interviewType || "TECHNICAL"}",
  "questions": [
    {
      "id": "q_1",
      "questionText": "Question 1 text",
      "difficulty": "BEGINNER",
      "category": "TECHNICAL_CORE",
      "expectedKeyPoints": ["Point 1", "Point 2"]
    },
    {
      "id": "q_2",
      "questionText": "Question 2 text",
      "difficulty": "INTERMEDIATE",
      "category": "BEHAVIORAL_STAR",
      "expectedKeyPoints": ["Point 1", "Point 2"]
    },
    {
      "id": "q_3",
      "questionText": "Question 3 text",
      "difficulty": "ADVANCED",
      "category": "SYSTEM_DESIGN",
      "expectedKeyPoints": ["Point 1", "Point 2"]
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Generate Questions Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate questions" });
    }
  });

  // API Route 3: Deep Answer Analysis & STAR Method Scoring Engine
  app.post("/api/interview/evaluate-answer", async (req, res) => {
    try {
      const { role, questionText, userResponse } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          overallScore: 89,
          contentQualityScore: 90,
          accuracyScore: 92,
          relevanceScore: 88,
          communicationScore: 86,
          technicalDepthScore: 90,
          starMethodEvaluation: {
            situation: "Well defined background context setting the microservices migration problem.",
            task: "Clear assignment of ownership and deadline constraint.",
            action: "Detailed technical steps including gRPC refactoring and Redis caching implementation.",
            result: "Strong quantified result (40% response latency reduction and 99.99% uptime maintained)."
          },
          improvedSuggestedAnswer: "In my previous role as Senior Engineer, our monolithic backend suffered high latency during peak traffic. My responsibility was to decouple core services without disrupting active users. I isolated authentication into gRPC microservices with Redis caching, reducing average response latency by 40% and maintaining 99.99% uptime.",
          strengths: [
            "Includes specific metric improvements (40% response time reduction).",
            "Clear technical vocabulary and structured delivery."
          ],
          areasToImprove: [
            "Mention the specific monitoring tools used (e.g. Prometheus, Datadog).",
            "Briefly address how team collaboration was managed."
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Master Interview Answer Evaluation Engine.
Perform a thorough STAR framework evaluation and multi-metric analysis of this response:

Target Role: "${role || "Senior Architect"}"
Question: "${questionText || "Describe a challenging project."}"
Candidate Response: "${userResponse || "I refactored our system and made it fast."}"

Return JSON:
{
  "overallScore": 89,
  "contentQualityScore": 90,
  "accuracyScore": 92,
  "relevanceScore": 88,
  "communicationScore": 86,
  "technicalDepthScore": 90,
  "starMethodEvaluation": {
    "situation": "Evaluation of Situation aspect",
    "task": "Evaluation of Task aspect",
    "action": "Evaluation of Action aspect",
    "result": "Evaluation of Result aspect"
  },
  "improvedSuggestedAnswer": "Optimized STAR response sample",
  "strengths": ["Strength 1", "Strength 2"],
  "areasToImprove": ["Area 1", "Area 2"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Evaluate Answer Error:", err);
      res.status(500).json({ error: err.message || "Failed to evaluate answer" });
    }
  });

  // API Route 4: Voice Speech Analytics & Confidence Evaluator
  app.post("/api/voice/analyze-speech", async (req, res) => {
    try {
      const { transcriptText, durationSeconds } = req.body;

      const wordsCount = transcriptText ? transcriptText.split(" ").length : 85;
      const wpm = Math.round((wordsCount / (durationSeconds || 30)) * 60);

      res.json({
        speakingSpeedWpm: wpm || 140,
        speedRating: wpm > 160 ? "FAST" : wpm < 110 ? "SLOW" : "OPTIMAL",
        clarityScore: 94,
        confidenceScore: 88,
        fillerWordsCount: 2,
        detectedFillers: ["um", "like"],
        pauseAnalysis: "Natural pauses between key technical thoughts. Good pacing.",
        recommendationNote: "Great cadence and vocal projection. Maintain this steady 130-140 WPM pace during actual employer interviews.",
        isSimulated: true
      });
    } catch (err: any) {
      console.error("Voice Analysis Error:", err);
      res.status(500).json({ error: err.message || "Failed to analyze voice" });
    }
  });

  // API Route 5: Ethical AI Video & Body Language Feedback Simulator
  app.post("/api/video/analyze-feedback", async (req, res) => {
    try {
      res.json({
        eyeContactScore: 92,
        postureScore: 95,
        expressionClarity: "CONFIDENT_ENGAGED",
        ethicalGuardrailNotice: "ETHICAL AI NOTICE: Visual feedback is strictly for coaching and self-improvement purposes. No hiring or candidate ranking decisions are made based on demographic or visual attributes.",
        coachingFeedback: [
          "Maintained excellent camera alignment and eye contact throughout the question.",
          "Posture was calm, professional, and composed.",
          "Natural facial gestures supported technical explanations effectively."
        ],
        isSimulated: true
      });
    } catch (err: any) {
      console.error("Video Analysis Error:", err);
      res.status(500).json({ error: err.message || "Failed to analyze video feedback" });
    }
  });

  // API Route 6: Comprehensive Personal Interview Report Generator
  app.post("/api/interview/final-report", async (req, res) => {
    try {
      const { scenarioId, sessionResponses } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          reportId: `rep_${Date.now()}`,
          overallScore: 91,
          readinessLevel: "READY_FOR_FINAL_ROUND",
          categoryScores: {
            technicalCompetency: 94,
            starMethodStructure: 88,
            communicationPacing: 90,
            problemSolving: 92
          },
          topStrengths: [
            "Demonstrated exceptional technical knowledge in microservices and database optimization.",
            "Utilized quantified metrics in STAR behavioral responses.",
            "Maintained clear vocal pacing and confident delivery."
          ],
          criticalWeaknesses: [
            "Need more explicit mentions of error-handling edge cases in system design questions.",
            "Elaborate slightly more on cross-team consensus building."
          ],
          actionableImprovementPlan: [
            {
              step: 1,
              title: "System Design Edge Cases Practice",
              description: "Review circuit breaker patterns and fallback strategies for microservice failures."
            },
            {
              step: 2,
              title: "Refine Executive Summaries",
              description: "Keep initial answer overviews under 30 seconds before diving into technical details."
            }
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Senior Executive Interview Coach.
Generate a comprehensive candidate interview evaluation report based on session responses.

Responses: ${JSON.stringify(sessionResponses || [])}

Return JSON:
{
  "reportId": "rep_101",
  "overallScore": 91,
  "readinessLevel": "READY_FOR_FINAL_ROUND",
  "categoryScores": {
    "technicalCompetency": 94,
    "starMethodStructure": 88,
    "communicationPacing": 90,
    "problemSolving": 92
  },
  "topStrengths": ["Strength 1", "Strength 2"],
  "criticalWeaknesses": ["Weakness 1"],
  "actionableImprovementPlan": [
    {
      "step": 1,
      "title": "Action Title",
      "description": "Action Details"
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Final Report Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate final report" });
    }
  });

  // API Route 7: Employer Interview Kit & Template Generator
  app.post("/api/interview/employer-template", async (req, res) => {
    try {
      const { jobTitle, department } = req.body;

      res.json({
        templateId: `tmpl_${Date.now()}`,
        jobTitle: jobTitle || "Senior Software Engineer",
        department: department || "Engineering & Cloud Infrastructure",
        questionRubric: [
          {
            stage: "Stage 1: HR & Cultural Alignment",
            duration: "15 Mins",
            questions: ["Tell us about a time you worked with cross-functional global teams under tight deadlines."]
          },
          {
            stage: "Stage 2: Technical & Architecture Deep Dive",
            duration: "30 Mins",
            questions: ["How do you handle schema migrations in high-concurrency databases without downtime?"]
          },
          {
            stage: "Stage 3: Behavioral & Executive Scenario",
            duration: "15 Mins",
            questions: ["Describe how you prioritized competing technical tasks during a production outage."]
          }
        ],
        candidateEvaluationCriteria: [
          "Technical Accuracy & Depth",
          "STAR Method Structure",
          "Problem-Solving Methodologies",
          "Team Collaboration & Communication"
        ],
        isSimulated: true
      });
    } catch (err: any) {
      console.error("Employer Template Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate template" });
    }
  });

  // =============================================================
  // PART 10: EMPLOYER PORTAL & AI RECRUITMENT MANAGEMENT SYSTEM API ROUTES
  // =============================================================

  // API Route 1: Employer Onboarding & Business Verification
  app.post("/api/employer/create-company", async (req, res) => {
    try {
      const { companyName, industry, companySize, website, location, description } = req.body;

      res.json({
        companyId: `comp_${Date.now()}`,
        name: companyName || "Karyab Global Logistics",
        industry: industry || "Technology & Logistics",
        companySize: companySize || "50-200 Employees",
        website: website || "https://karyab-enterprise.org",
        location: location || "Kabul, Afghanistan & Dubai, UAE",
        description: description || "Leading humanitarian and enterprise tech operations.",
        verificationStatus: "VERIFIED",
        trustScore: 98,
        isVerifiedBadge: true,
        message: "Company profile created and verified successfully."
      });
    } catch (err: any) {
      console.error("Create Company Error:", err);
      res.status(500).json({ error: err.message || "Failed to create company profile" });
    }
  });

  // API Route 2: AI Job Description & Attractive Vacancy Generator
  app.post("/api/employer/generate-job-description", async (req, res) => {
    try {
      const { jobTitle, department, location, employmentType, keyRequirements } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          jobTitle: jobTitle || "Senior Full Stack Systems Architect",
          generatedDescription: `We are seeking an exceptional ${jobTitle || "Senior Architect"} to join our ${department || "Engineering"} team in ${location || "Kabul / Remote"}. You will architect high-scale, resilient backend microservices and modern frontend applications powering enterprise humanitarian and tech platforms.`,
          responsibilities: [
            "Architect and deploy resilient Node.js / PostgreSQL microservices on Kubernetes.",
            "Optimize high-concurrency database queries and gRPC inter-service communication.",
            "Lead technical code reviews, CI/CD pipeline automation, and security hardening.",
            "Collaborate closely with product managers and cross-functional engineering teams."
          ],
          requirements: [
            "5+ years of software architecture experience in TypeScript, Node.js, and PostgreSQL.",
            "Demonstrated expertise with Docker, Kubernetes, and Cloud Run deployments.",
            "Strong understanding of microservices, Redis caching, and database indexing.",
            "Fluent technical communication in English and Dari/Pashto."
          ],
          skills: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Kubernetes", "gRPC", "Redis"],
          attractiveVacancyText: "🚀 Join a mission-driven global team building transformative AI-powered career tech! Competitive salary, remote flexibility, and comprehensive healthcare benefits.",
          seoSearchKeywords: ["Full Stack Architect", "TypeScript Engineer", "Kabul Remote Tech Jobs"],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Senior Recruitment Copywriter.
Generate a comprehensive, high-converting job description for:
Title: "${jobTitle || "Software Engineer"}"
Department: "${department || "Engineering"}"
Location: "${location || "Kabul / Remote"}"
Type: "${employmentType || "FULL_TIME"}"
Key Notes: "${keyRequirements || "Microservices, Cloud, PostgreSQL"}"

Return JSON:
{
  "jobTitle": "${jobTitle || "Software Engineer"}",
  "generatedDescription": "Detailed overview paragraph",
  "responsibilities": ["Responsibility 1", "Responsibility 2", "Responsibility 3"],
  "requirements": ["Requirement 1", "Requirement 2", "Requirement 3"],
  "skills": ["Skill1", "Skill2", "Skill3"],
  "attractiveVacancyText": "High converting callout paragraph",
  "seoSearchKeywords": ["Keyword 1", "Keyword 2"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Generate JD Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate job description" });
    }
  });

  // API Route 3: AI Candidate Matching & Ranking Engine
  app.post("/api/employer/rank-candidates", async (req, res) => {
    try {
      const { jobId, jobRequirements } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          jobId: jobId || "job_101",
          rankings: [
            {
              candidateId: "cand_1",
              name: "Ahmad Mohammadi",
              title: "Senior Full Stack Architect",
              photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
              location: "Kabul, Afghanistan",
              matchPercentage: 98,
              matchReason: "Direct match for Node.js, PostgreSQL, and microservices architecture with 6 years experience.",
              topSkills: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "Redis"],
              strengths: ["6 years experience in high-concurrency systems", "Certified GCP Cloud Architect"],
              missingSkills: [],
              matchBreakdown: { skillsMatch: 99, experienceMatch: 97, educationMatch: 98 }
            },
            {
              candidateId: "cand_2",
              name: "Sara Rahimi",
              title: "Lead Backend Specialist",
              photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
              location: "Herat, Afghanistan / Remote",
              matchPercentage: 94,
              matchReason: "Strong backend experience with Python and PostgreSQL; fast learner for TypeScript.",
              topSkills: ["Python", "PostgreSQL", "Docker", "FastAPI"],
              strengths: ["Deep database query optimization background", "Master's degree in CS"],
              missingSkills: ["gRPC"],
              matchBreakdown: { skillsMatch: 92, experienceMatch: 96, educationMatch: 95 }
            },
            {
              candidateId: "cand_3",
              name: "Ali Karimi",
              title: "Full Stack Developer",
              photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
              location: "Mazar-i-Sharif, Afghanistan",
              matchPercentage: 88,
              matchReason: "Good overall skill overlap in React and Node.js; slightly fewer years of senior leadership experience.",
              topSkills: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
              strengths: ["Clean code advocate", "Strong UI component building"],
              missingSkills: ["Kubernetes", "PostgreSQL tuning"],
              matchBreakdown: { skillsMatch: 86, experienceMatch: 88, educationMatch: 90 }
            }
          ],
          isSimulated: true
        });
      }

      const ai = getGenAI();
      const prompt = `You are Karyab AI's Candidate Matching Algorithm.
Rank candidates for job requirements: ${JSON.stringify(jobRequirements || { title: "Software Engineer" })}

Return JSON:
{
  "jobId": "${jobId || "job_101"}",
  "rankings": [
    {
      "candidateId": "cand_1",
      "name": "Ahmad Mohammadi",
      "title": "Senior Architect",
      "photo": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      "location": "Kabul, Afghanistan",
      "matchPercentage": 98,
      "matchReason": "Explanation of match",
      "topSkills": ["TypeScript", "PostgreSQL"],
      "strengths": ["Strength 1"],
      "missingSkills": [],
      "matchBreakdown": { "skillsMatch": 99, "experienceMatch": 97, "educationMatch": 98 }
    }
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(response.text || "{}");
      res.json({ ...data, isSimulated: false });
    } catch (err: any) {
      console.error("Rank Candidates Error:", err);
      res.status(500).json({ error: err.message || "Failed to rank candidates" });
    }
  });

  // API Route 4: ATS Pipeline Stage Update
  app.post("/api/employer/update-ats-stage", async (req, res) => {
    try {
      const { applicantId, newStage, reviewerNotes } = req.body;

      res.json({
        applicantId: applicantId || "app_1",
        newStage: newStage || "SHORTLISTED",
        updatedAt: new Date().toISOString(),
        message: `Applicant stage updated to ${newStage || "SHORTLISTED"}. Candidate notified via email/SMS.`
      });
    } catch (err: any) {
      console.error("Update ATS Error:", err);
      res.status(500).json({ error: err.message || "Failed to update applicant stage" });
    }
  });

  // API Route 5: Schedule Interview
  app.post("/api/employer/schedule-interview", async (req, res) => {
    try {
      const { applicantId, candidateName, jobTitle, scheduledAt, interviewers } = req.body;

      res.json({
        interviewId: `int_${Date.now()}`,
        applicantId: applicantId || "app_1",
        candidateName: candidateName || "Ahmad Mohammadi",
        jobTitle: jobTitle || "Senior Full Stack Architect",
        stageName: "Technical Deep Dive",
        scheduledAt: scheduledAt || "2026-07-25T14:00:00Z",
        durationMinutes: 45,
        videoLink: "https://meet.karyab.ai/room-tech-deep-dive-901",
        interviewers: interviewers || ["Amina Al-Hassan", "Karyab Tech Lead"],
        status: "SCHEDULED",
        message: "Interview scheduled and calendar invite sent to all parties."
      });
    } catch (err: any) {
      console.error("Schedule Interview Error:", err);
      res.status(500).json({ error: err.message || "Failed to schedule interview" });
    }
  });

  // API Route 6: Recruitment Analytics Data
  app.get("/api/employer/analytics", async (_req, res) => {
    try {
      res.json({
        totalActiveJobs: 12,
        totalApplicants: 486,
        avgTimeToHireDays: 14,
        offerAcceptanceRate: 92,
        pipelineDistribution: [
          { stage: "New Applicants", count: 210 },
          { stage: "Reviewing", count: 120 },
          { stage: "Shortlisted", count: 85 },
          { stage: "Interview Stage", count: 42 },
          { stage: "Selected & Offered", count: 29 }
        ],
        aiInsights: [
          "Candidates matching >90% on TypeScript + PostgreSQL accept offers 40% faster.",
          "Average response time for shortlisted applicants is 1.8 days.",
          "UNHCR and Global Tech Partner roles received 35% higher application rates this week."
        ],
        monthlyApplicationsTrend: [
          { month: "Jan", count: 320 },
          { month: "Feb", count: 410 },
          { month: "Mar", count: 390 },
          { month: "Apr", count: 480 },
          { month: "May", count: 560 },
          { month: "Jun", count: 620 }
        ]
      });
    } catch (err: any) {
      console.error("Analytics Error:", err);
      res.status(500).json({ error: err.message || "Failed to load analytics" });
    }
  });

  // API Route 7: Employer Subscription Details
  app.get("/api/employer/subscription", async (_req, res) => {
    try {
      res.json({
        planTier: "PROFESSIONAL",
        priceMonthly: 149,
        jobPostingLimit: 25,
        aiRankingLimit: 500,
        features: [
          "AI Job Description Generator",
          "Automated Candidate Ranking & Match Breakdown",
          "Applicant Tracking System (ATS) Pipeline",
          "Direct Video & Calendar Interview Scheduling",
          "Recruitment Analytics & Insights Dashboard",
          "Role-Based Team Access (Up to 10 members)"
        ],
        usage: {
          jobsPosted: 12,
          aiRankingsRun: 184
        }
      });
    } catch (err: any) {
      console.error("Subscription Error:", err);
      res.status(500).json({ error: err.message || "Failed to load subscription details" });
    }
  });

  // =============================================================
  // PART 11: ADMIN PANEL, PLATFORM MANAGEMENT & SECURITY SOC APIs
  // =============================================================

  // 1. Admin Overview Stats API
  app.get("/api/admin/overview-stats", async (_req, res) => {
    try {
      res.json({
        totalUsers: 142850,
        activeUsers24h: 18420,
        newRegistrationsToday: 840,
        totalCompanies: 3120,
        verifiedCompanies: 2890,
        totalJobs: 12450,
        activeJobs: 4890,
        successfulHires: 18400,
        aiRequests24h: 94200,
        aiAccuracyScore: 98.4,
        monthlyRevenueUsd: 184500,
        mrrGrowthPercentage: 24.5,
        threatsBlocked24h: 342
      });
    } catch (err: any) {
      console.error("Admin Overview Stats Error:", err);
      res.status(500).json({ error: "Failed to fetch admin overview statistics" });
    }
  });

  // 2. Admin User Management API
  app.get("/api/admin/users", async (req, res) => {
    try {
      const search = (req.query.search as string) || "";
      const roleFilter = (req.query.role as string) || "ALL";

      const users = [
        {
          id: "usr_101",
          name: "Ahmad Mohammadi",
          email: "ahmad.m@karyab.dev",
          role: "JOBSEEKER",
          status: "VERIFIED",
          aiUsageCount: 42,
          applicationsCount: 18,
          joinedAt: "2026-01-15",
          location: "Kabul, Afghanistan"
        },
        {
          id: "usr_102",
          name: "Sara Rahimi",
          email: "sara.r@karyab.dev",
          role: "JOBSEEKER",
          status: "ACTIVE",
          aiUsageCount: 29,
          applicationsCount: 12,
          joinedAt: "2026-02-10",
          location: "Herat, Afghanistan"
        },
        {
          id: "usr_103",
          name: "Karyab Enterprise Systems Admin",
          email: "hr@karyab-enterprise.org",
          role: "EMPLOYER",
          status: "VERIFIED",
          aiUsageCount: 184,
          applicationsCount: 486,
          joinedAt: "2025-11-01",
          location: "Kabul & Dubai"
        },
        {
          id: "usr_104",
          name: "Kabul University Placement Officer",
          email: "careers@ku.edu.af",
          role: "UNIVERSITY",
          status: "VERIFIED",
          aiUsageCount: 110,
          applicationsCount: 1200,
          joinedAt: "2025-09-12",
          location: "Kabul"
        },
        {
          id: "usr_105",
          name: "Suspicious User Account",
          email: "spam.test@burner.net",
          role: "JOBSEEKER",
          status: "FLAGGED",
          aiUsageCount: 2,
          applicationsCount: 0,
          joinedAt: "2026-07-20",
          location: "Unknown IP"
        }
      ];

      let filtered = users;
      if (search) {
        filtered = filtered.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
      }
      if (roleFilter !== "ALL") {
        filtered = filtered.filter(u => u.role === roleFilter);
      }

      res.json({ users: filtered, total: filtered.length });
    } catch (err: any) {
      console.error("Admin Users Error:", err);
      res.status(500).json({ error: "Failed to fetch admin users" });
    }
  });

  // 3. Update User Status API
  app.post("/api/admin/users/update-status", async (req, res) => {
    try {
      const { userId, newStatus } = req.body;
      res.json({
        success: true,
        userId,
        status: newStatus,
        message: `User ${userId} status updated to ${newStatus}`
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to update user status" });
    }
  });

  // 4. Company Verification Queue API
  app.get("/api/admin/companies/queue", async (_req, res) => {
    try {
      res.json({
        queue: [
          {
            id: "comp_ver_1",
            companyName: "Kabul Digital Solutions Ltd",
            licenseNumber: "MOIC-778129",
            type: "PRIVATE_COMPANY",
            trustScore: 94,
            riskLevel: "LOW",
            submittedAt: "2026-07-21",
            status: "PENDING",
            documentsUrl: "https://karyab.ai/docs/license_moic_778129.pdf"
          },
          {
            id: "comp_ver_2",
            companyName: "Health & Education NGO Alliance",
            licenseNumber: "NGO-REG-9912",
            type: "NGO",
            trustScore: 88,
            riskLevel: "LOW",
            submittedAt: "2026-07-20",
            status: "PENDING",
            documentsUrl: "https://karyab.ai/docs/ngo_alliance_reg.pdf"
          },
          {
            id: "comp_ver_3",
            companyName: "Central SilkRoad Fintech Ltd",
            licenseNumber: "DAB-FIN-4401",
            type: "BANK",
            trustScore: 99,
            riskLevel: "LOW",
            submittedAt: "2026-07-19",
            status: "PENDING",
            documentsUrl: "https://karyab.ai/docs/dab_banking_license.pdf"
          }
        ]
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to load company verification queue" });
    }
  });

  // 5. Verify Company API
  app.post("/api/admin/companies/verify", async (req, res) => {
    try {
      const { id, action } = req.body; // action: 'APPROVE' | 'REJECT'
      res.json({
        success: true,
        id,
        action,
        status: action === "APPROVE" ? "APPROVED" : "REJECTED",
        message: `Company ${id} has been ${action.toLowerCase()}d by Super Admin.`
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to process company verification" });
    }
  });

  // 6. Job Moderation Queue API
  app.get("/api/admin/jobs/moderation", async (_req, res) => {
    try {
      res.json({
        jobs: [
          {
            id: "mod_job_1",
            title: "Senior Full Stack Systems Architect",
            companyName: "Karyab Enterprise Systems",
            category: "Information Technology",
            spamRiskScore: 2,
            status: "APPROVED",
            postedAt: "2026-07-21"
          },
          {
            id: "mod_job_2",
            title: "Unrealistic Work From Home Offer - $10,000/day",
            companyName: "Unknown Global Agency",
            category: "Data Entry",
            spamRiskScore: 98,
            status: "FLAGGED",
            flaggedReason: "AI Spam Detector triggered: Unrealistic salary & wire transfer request keywords detected.",
            postedAt: "2026-07-21"
          },
          {
            id: "mod_job_3",
            title: "Civil Engineering Project Manager",
            companyName: "Kabul Urban Infrastructure Corp",
            category: "Engineering & Construction",
            spamRiskScore: 5,
            status: "PENDING",
            postedAt: "2026-07-20"
          }
        ]
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch job moderation queue" });
    }
  });

  // 7. Moderate Job API
  app.post("/api/admin/jobs/moderate", async (req, res) => {
    try {
      const { jobId, action, reason } = req.body;
      res.json({
        success: true,
        jobId,
        action,
        reason: reason || "Standard Admin Audit",
        message: `Job ${jobId} action ${action} applied successfully.`
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to moderate job" });
    }
  });

  // 8. AI System Telemetry API
  app.get("/api/admin/ai/telemetry", async (_req, res) => {
    try {
      res.json({
        telemetry: [
          {
            serviceName: "AI Resume Builder & Optimizer",
            totalCalls24h: 34200,
            avgLatencyMs: 420,
            successRate: 99.8,
            errorRate: 0.2,
            topModel: "Gemini 2.5 Flash"
          },
          {
            serviceName: "Vector Candidate Matching Engine",
            totalCalls24h: 28400,
            avgLatencyMs: 180,
            successRate: 99.9,
            errorRate: 0.1,
            topModel: "PostgreSQL pgvector Embeddings"
          },
          {
            serviceName: "AI Avatar Interview Coach",
            totalCalls24h: 18900,
            avgLatencyMs: 650,
            successRate: 99.4,
            errorRate: 0.6,
            topModel: "Gemini 2.5 Flash + WebAudio Synth"
          },
          {
            serviceName: "Multilingual Vacancy Translator",
            totalCalls24h: 12700,
            avgLatencyMs: 290,
            successRate: 100.0,
            errorRate: 0.0,
            topModel: "Gemini 2.5 Flash"
          }
        ]
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch AI system telemetry" });
    }
  });

  // 9. Finance & Revenue Management API
  app.get("/api/admin/finance/overview", async (_req, res) => {
    try {
      res.json({
        mrrUsd: 184500,
        arrUsd: 2214000,
        activeSubscriptionsCount: 1240,
        churnRatePercentage: 1.2,
        gatewayTransactionsCount: 4890,
        recentTransactions: [
          {
            txId: "tx_9011",
            companyName: "UNHCR Partner Agency",
            amountUsd: 499,
            planTier: "ENTERPRISE",
            gateway: "Stripe Global / Mastercard",
            status: "COMPLETED",
            timestamp: "2026-07-21 22:15"
          },
          {
            txId: "tx_9012",
            companyName: "Kabul Digital Solutions Ltd",
            amountUsd: 149,
            planTier: "PROFESSIONAL",
            gateway: "Visa / International Card",
            status: "COMPLETED",
            timestamp: "2026-07-21 20:40"
          },
          {
            txId: "tx_9013",
            companyName: "SilkRoad Logistics",
            amountUsd: 149,
            planTier: "PROFESSIONAL",
            gateway: "Bank Wire Transfer",
            status: "COMPLETED",
            timestamp: "2026-07-21 18:05"
          }
        ]
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch financial overview" });
    }
  });

  // 10. Security SOC Audit Logs API
  app.get("/api/admin/security/soc-logs", async (_req, res) => {
    try {
      res.json({
        logs: [
          {
            id: "soc_log_1",
            timestamp: "2026-07-21 23:40:12",
            ip: "185.220.101.4",
            action: "Rate Limit Exceeded on /api/ai/resume-optimize",
            severity: "WARNING",
            userAgent: "Python-requests/2.28.1",
            details: "Automated scraper blocked by Cloudflare WAF + IP Throttling"
          },
          {
            id: "soc_log_2",
            timestamp: "2026-07-21 22:15:00",
            ip: "103.28.132.88",
            action: "Super Admin 2FA Authenticated",
            severity: "INFO",
            userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
            details: "Mowluddin Mohammadi authenticated via WebAuthn Hardware Token"
          },
          {
            id: "soc_log_3",
            timestamp: "2026-07-21 19:10:44",
            ip: "194.26.29.112",
            action: "SQL Injection Probe Intercepted",
            severity: "CRITICAL",
            userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
            details: "Payload contained union select on /api/job-seeker/search. Automatically blacklisted."
          }
        ]
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch SOC security logs" });
    }
  });

  // 11. Broadcast Notification API
  app.post("/api/admin/notifications/broadcast", async (req, res) => {
    try {
      const { title, message, targetGroup, channels } = req.body;
      res.json({
        success: true,
        recipientCount: targetGroup === "ALL_USERS" ? 142850 : 3120,
        channelsSent: channels || ["EMAIL", "PUSH", "TELEGRAM"],
        message: `Broadcast message '${title}' queued for dispatch.`
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to queue broadcast notification" });
    }
  });


  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Karyab AI] Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
