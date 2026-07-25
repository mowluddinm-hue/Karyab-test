import {
  TechStackItem,
  MicroserviceSpec,
  DatabaseEntity,
  ApiEndpointSpec,
  SystemMetric
} from "../types";

export const KARYAB_METADATA = {
  name: "کاریاب AI (KARYAB AI)",
  tagline: "Enterprise AI-Powered Global Recruitment Ecosystem Architecture",
  founder: "Mowluddin Mohammadi",
  country: "Afghanistan",
  vision: "Build the most advanced AI-powered recruitment ecosystem connecting job seekers, employers, companies, NGOs, and global organizations through artificial intelligence.",
  competitors: ["LinkedIn Jobs", "Indeed", "Bayt", "Glassdoor"],
  version: "v1.0.0 Enterprise System Architecture Blueprint"
};

export const SYSTEM_METRICS: SystemMetric[] = [
  { label: "Target Microservices Latency", value: "< 45ms", change: "99.95% SLA Target", isPositive: true },
  { label: "AI Resume Parsing Speed", value: "1.2 sec", change: "Gemini 2.5 Flash", isPositive: true },
  { label: "Concurrent User Target", value: "2,500,000+", change: "Horizontal K8s Pod Scaling", isPositive: true },
  { label: "Lighthouse Target Score", value: "100 / 100", change: "Performance & SEO Perfect", isPositive: true },
];

export const TECH_STACK_ITEMS: TechStackItem[] = [
  {
    category: "Frontend",
    technology: "React 19 + TypeScript + Tailwind CSS v4 + Motion",
    selectedVersion: "v19.0.1 / v4.1",
    roleInKaryab: "Ultra-fast, accessible Single Page & Progressive Web App (PWA) client with localized Dari/Pashto/English support.",
    justification: "Provides atomic visual rendering, zero runtime styling overhead, strict type safety for mission-critical recruitment data, and dynamic animation hooks.",
    competitorComparison: "Rivals LinkedIn's web performance by delivering sub-100ms first input delay and lightweight bundle sizes."
  },
  {
    category: "Backend",
    technology: "Node.js (Express / NestJS Microservices) + TypeScript",
    selectedVersion: "v22.x LTS",
    roleInKaryab: "Event-driven asynchronous microservices API gateway and core domain logic services.",
    justification: "High throughput asynchronous non-blocking I/O for handling thousands of concurrent candidate-job requests with minimal server footprint.",
    competitorComparison: "Provides higher API throughput and modular service isolation compared to legacy monolithic backend frameworks."
  },
  {
    category: "Database & Cache",
    technology: "PostgreSQL 16 + Prisma ORM + Redis v7 Caching",
    selectedVersion: "v16.2 / v7.2",
    roleInKaryab: "Relational ACID-compliant transactional persistence for users, jobs, applications, plus sub-millisecond Redis memory layer.",
    justification: "Structured relational integrity for complex job-employer queries, while Redis caches hot job listings, session states, and candidate match scores.",
    competitorComparison: "Outperforms standard MySQL setups in complex spatial/full-text search and JSONB query performance."
  },
  {
    category: "AI Infrastructure",
    technology: "Gemini 2.5 Flash API + Vector DB (pgvector / Qdrant)",
    selectedVersion: "Gemini 2.5 Enterprise",
    roleInKaryab: "Resume optimization, AI candidate-job matching, automated interview coaching, skill gap detection, and localized translation.",
    justification: "Gemini's sub-second latency and high context window enable instant parsing of multi-page resumes and real-time candidate ranking.",
    competitorComparison: "Surpasses legacy keyword matching by understanding semantic intent, skill equivalencies, and localized job context."
  },
  {
    category: "Cloud & Security",
    technology: "Docker + Kubernetes (GKE / AWS EKS) + Cloudflare Enterprise CDN",
    selectedVersion: "K8s v1.30+",
    roleInKaryab: "Containerized deployment, zero-downtime rolling updates, DDoS mitigation, global edge caching, and SSL/TLS 1.3 termination.",
    justification: "Ensures fault tolerance, auto-scaling during application surges, and multi-region deployment across Asia, Europe, and Middle East.",
    competitorComparison: "Rivaling Indeed's global edge infrastructure with automated failover and edge security rules."
  }
];

export const MICROSERVICES_LIST: MicroserviceSpec[] = [
  {
    id: "ms-auth",
    name: "Authentication & Identity Service",
    code: "AUTH-MS",
    description: "Handles JWT tokens, OAuth2 (Google, LinkedIn), 2FA authentication, role-based access control (RBAC), and user sessions.",
    responsibility: [
      "User sign-up & multi-factor verification",
      "OAuth2 social identity federation",
      "Role-based permission validation (Candidate, Employer, NGO, Admin)",
      "Session token rotation & revoke lists in Redis"
    ],
    databaseType: "PostgreSQL (Users, Sessions, Refresh Tokens)",
    primaryAPIs: ["POST /api/v1/auth/login", "POST /api/v1/auth/register", "POST /api/v1/auth/verify-2fa"],
    securityControls: ["Bcrypt work factor 12", "JWT RS256 signing", "Rate-limiting 5 req/min/IP"],
    slaTarget: "99.99% Uptime, < 25ms Response"
  },
  {
    id: "ms-user",
    name: "User & Candidate Profile Service",
    code: "USER-MS",
    description: "Manages candidate personal profiles, work histories, education, skills inventory, certificates, and job preferences.",
    responsibility: [
      "Candidate profile CRUD operations",
      "Portfolio & certificate document uploads",
      "Skill matrix taxonomy mapping",
      "Privacy visibility settings (Public, Hidden, Employer-Only)"
    ],
    databaseType: "PostgreSQL (Profiles, Skills, Certifications) + S3 Document Bucket",
    primaryAPIs: ["GET /api/v1/profiles/me", "PUT /api/v1/profiles/me", "POST /api/v1/profiles/skills"],
    securityControls: ["Field-level payload encryption", "Strict RBAC access validation"],
    slaTarget: "99.95% Uptime, < 35ms Response"
  },
  {
    id: "ms-company",
    name: "Employer & NGO Verification Service",
    code: "COMPANY-MS",
    description: "Manages company registration, government/NGO verification credentials, team seats, and recruiter permissions.",
    responsibility: [
      "Company profile & brand portal management",
      "Official NGO & Ministry license verification queue",
      "Multi-recruiter team seats & privilege delegation",
      "Employer billing address and subscription status"
    ],
    databaseType: "PostgreSQL (Companies, VerificationDocs, TeamSeats)",
    primaryAPIs: ["POST /api/v1/companies/register", "GET /api/v1/companies/:id", "POST /api/v1/companies/verify"],
    securityControls: ["Document hash immutability", "Manual super-admin audit flow"],
    slaTarget: "99.9% Uptime, < 40ms Response"
  },
  {
    id: "ms-job",
    name: "Job Engine & Listing Service",
    code: "JOB-MS",
    description: "Handles vacancy creation, job indexing, full-text spatial search, filters (Remote, Full-time, NGO), and expiration lifecycle.",
    responsibility: [
      "Job vacancy publishing and drafting",
      "Full-text search indexing across Dari, Pashto, English",
      "Location geo-spatial search (Afghanistan provinces + Global)",
      "Job application pipeline stage definitions"
    ],
    databaseType: "PostgreSQL + Elasticsearch / Redis Job Index",
    primaryAPIs: ["GET /api/v1/jobs/search", "POST /api/v1/jobs", "GET /api/v1/jobs/:id"],
    securityControls: ["XSS input sanitization", "Job fraud spam detector filtering"],
    slaTarget: "99.95% Uptime, < 30ms Response"
  },
  {
    id: "ms-resume-ai",
    name: "AI Resume & Portfolio Engine",
    code: "RESUME-AI-MS",
    description: "Utilizes Gemini 2.5 Flash for PDF/Word resume parsing, ATS score optimization, formatting, and multi-language generation.",
    responsibility: [
      "Optical OCR & PDF text extraction",
      "AI resume optimization tailored to target job requirements",
      "ATS (Applicant Tracking System) keyword density scoring",
      "Multi-language resume synthesis (English, Dari, Pashto)"
    ],
    databaseType: "MongoDB / S3 Object Storage + Vector Embeddings",
    primaryAPIs: ["POST /api/v1/ai/resume/parse", "POST /api/v1/ai/resume/optimize", "POST /api/v1/ai/resume/generate-pdf"],
    securityControls: ["PII data redaction prior to AI processing", "Temporary RAM buffer purging"],
    slaTarget: "99.8% Uptime, < 1.2s Response"
  },
  {
    id: "ms-match-ai",
    name: "AI Candidate-Job Matching & Ranking Engine",
    code: "MATCH-AI-MS",
    description: "Calculates multidimensional match scores between candidates and jobs using vector embeddings and Gemini logic.",
    responsibility: [
      "Vector embedding comparison (Candidate Skills vs Job Specs)",
      "Weighted score calculation (Skills 35%, Experience 25%, Edu 15%, Location 15%, Salary 10%)",
      "Automated candidate ranking matrix for recruiters",
      "Instant top-match recommendations for job seekers"
    ],
    databaseType: "pgvector / Qdrant Vector DB + Redis Cache",
    primaryAPIs: ["POST /api/v1/ai/match/candidate-job", "GET /api/v1/ai/match/recommendations"],
    securityControls: ["Algorithmic bias mitigation checks", "Rate limiting on bulk scoring"],
    slaTarget: "99.9% Uptime, < 250ms Response"
  },
  {
    id: "ms-interview-ai",
    name: "AI Interview & Career Coaching Service",
    code: "INTERVIEW-AI-MS",
    description: "Interactive mock interview simulator providing real-time technical questions, voice/text feedback, and STAR-method analysis.",
    responsibility: [
      "Role-specific interview question synthesis",
      "Voice-to-text / speech response evaluation",
      "STAR method structural grading & constructive feedback",
      "Personalized career development learning roadmaps"
    ],
    databaseType: "PostgreSQL (InterviewSessions, FeedbackHistory)",
    primaryAPIs: ["POST /api/v1/ai/interview/start", "POST /api/v1/ai/interview/submit-answer"],
    securityControls: ["Encrypted audio stream buffers", "Strict session isolation"],
    slaTarget: "99.8% Uptime, < 800ms Feedback"
  },
  {
    id: "ms-notification",
    name: "Notification & Messaging Service",
    code: "NOTIF-MS",
    description: "Dispatches real-time WebSocket alerts, SMS updates, and email notifications for job updates and interview invites.",
    responsibility: [
      "Real-time applicant update WebSockets",
      "SMS alerts for regions with low bandwidth / internet connectivity",
      "Email digests (SendGrid / AWS SES)",
      "In-app messaging between verified employers and candidates"
    ],
    databaseType: "Redis Pub/Sub + PostgreSQL Notification Logs",
    primaryAPIs: ["POST /api/v1/notifications/send", "GET /api/v1/notifications/unread"],
    securityControls: ["Sender verification", "Anti-phishing email headers"],
    slaTarget: "99.95% Uptime, < 15ms Pub/Sub"
  },
  {
    id: "ms-payment",
    name: "Payment & Subscription Service",
    code: "PAYMENT-MS",
    description: "Manages employer job posting packages, enterprise subscription tiers, local mobile payment gateways, and NGO grants.",
    responsibility: [
      "Stripe / Paypal international credit card processing",
      "Local regional mobile wallet payment adapters",
      "Employer subscription quota tracking & invoicing",
      "Free posting allocation for verified local NGOs"
    ],
    databaseType: "PostgreSQL (Transactions, Invoices, Subscriptions)",
    primaryAPIs: ["POST /api/v1/payments/checkout", "POST /api/v1/payments/webhook"],
    securityControls: ["PCI-DSS compliance isolation", "HMAC signature verification"],
    slaTarget: "99.99% Uptime, < 100ms Response"
  },
  {
    id: "ms-admin",
    name: "Super Admin & Security Monitoring System",
    code: "ADMIN-MS",
    description: "Central command center for platform moderation, analytics dashboards, system audit logs, and fraud prevention.",
    responsibility: [
      "Platform analytics & metrics telemetry",
      "Employer verification queue approval",
      "Job listing moderation & content policy enforcement",
      "Security threat logging & rate-limit monitoring"
    ],
    databaseType: "PostgreSQL Analytics + ClickHouse Log Store",
    primaryAPIs: ["GET /api/v1/admin/stats", "POST /api/v1/admin/verify-employer"],
    securityControls: ["Strict hardware 2FA for super-admins", "Immutable audit trail"],
    slaTarget: "99.9% Uptime, < 50ms Response"
  }
];

export const DATABASE_ENTITIES: DatabaseEntity[] = [
  {
    name: "User Account",
    table: "users",
    description: "Primary user authentication identity supporting Candidates, Employers, NGOs, and Admins.",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY, DEFAULT gen_random_uuid()", description: "Unique user identifier" },
      { name: "email", type: "VARCHAR(255)", constraints: "UNIQUE, NOT NULL", description: "User email address" },
      { name: "password_hash", type: "VARCHAR(255)", constraints: "NOT NULL", description: "Bcrypt hash password string" },
      { name: "role", type: "ENUM", constraints: "NOT NULL", description: "CANDIDATE | EMPLOYER | NGO | ADMIN" },
      { name: "is_verified", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Identity email / phone verification" },
      { name: "created_at", type: "TIMESTAMPTZ", constraints: "DEFAULT NOW()", description: "Account creation timestamp" }
    ],
    indexes: ["CREATE INDEX idx_users_email ON users(email);", "CREATE INDEX idx_users_role ON users(role);"],
    securityNote: "Passwords hashed with Bcrypt (work factor 12). Sensitive field transport encrypted via TLS 1.3."
  },
  {
    name: "Candidate Profile",
    table: "candidate_profiles",
    description: "Detailed career profile, bio, location, languages, and resume files for job seekers.",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Profile identifier" },
      { name: "user_id", type: "UUID", constraints: "FOREIGN KEY (users.id) ON DELETE CASCADE", description: "Associated user account" },
      { name: "full_name", type: "VARCHAR(255)", constraints: "NOT NULL", description: "Candidate legal full name" },
      { name: "headline", type: "VARCHAR(255)", constraints: "NOT NULL", description: "Professional title e.g. Senior Software Architect" },
      { name: "location_country", type: "VARCHAR(100)", constraints: "NOT NULL", description: "Country of residence e.g. Afghanistan, UAE, Germany" },
      { name: "bio_summary", type: "TEXT", constraints: "NULLABLE", description: "AI-optimized professional summary" },
      { name: "experience_years", type: "INT", constraints: "DEFAULT 0", description: "Total professional experience years" }
    ],
    indexes: ["CREATE INDEX idx_profiles_user ON candidate_profiles(user_id);", "CREATE INDEX idx_profiles_location ON candidate_profiles(location_country);"],
    securityNote: "Profile visibility preferences enforced at application layer before query execution."
  },
  {
    name: "Company & Organization",
    table: "companies",
    description: "Company branding, legal verification credentials, NGO status, and contact details.",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Company identifier" },
      { name: "company_name", type: "VARCHAR(255)", constraints: "NOT NULL", description: "Registered entity name" },
      { name: "org_type", type: "ENUM", constraints: "NOT NULL", description: "PRIVATE_COMPANY | NGO | GOVERNMENT | INTERNATIONAL_ORG" },
      { name: "license_number", type: "VARCHAR(100)", constraints: "NOT NULL", description: "Official ministry / government license ID" },
      { name: "is_approved", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Karyab AI admin verification status" },
      { name: "headquarters", type: "VARCHAR(200)", constraints: "NOT NULL", description: "HQ location city and country" }
    ],
    indexes: ["CREATE INDEX idx_company_license ON companies(license_number);", "CREATE INDEX idx_company_approved ON companies(is_approved);"],
    securityNote: "License documents stored in private encrypted bucket; accessible only to compliance admins."
  },
  {
    name: "Job Vacancy Listing",
    table: "jobs",
    description: "Job posting details, requirements, compensation ranges, and location flags.",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Job posting identifier" },
      { name: "company_id", type: "UUID", constraints: "FOREIGN KEY (companies.id)", description: "Posting company identifier" },
      { name: "title", type: "VARCHAR(255)", constraints: "NOT NULL", description: "Job title e.g. Full Stack AI Engineer" },
      { name: "job_type", type: "ENUM", constraints: "NOT NULL", description: "FULL_TIME | PART_TIME | CONTRACT | NGO_PROJECT" },
      { name: "is_remote", type: "BOOLEAN", constraints: "DEFAULT FALSE", description: "Remote work availability" },
      { name: "salary_min", type: "DECIMAL(12,2)", constraints: "NULLABLE", description: "Minimum compensation range" },
      { name: "salary_max", type: "DECIMAL(12,2)", constraints: "NULLABLE", description: "Maximum compensation range" },
      { name: "status", type: "ENUM", constraints: "DEFAULT 'ACTIVE'", description: "DRAFT | ACTIVE | CLOSED | EXPIRED" }
    ],
    indexes: ["CREATE INDEX idx_jobs_company ON jobs(company_id);", "CREATE INDEX idx_jobs_status_type ON jobs(status, job_type);"],
    securityNote: "Salary ranges strictly sanitized to prevent injection attacks; indexing optimized for search filters."
  },
  {
    name: "Job Application",
    table: "applications",
    description: "Links candidates to job vacancies, tracking application stage and AI match scores.",
    columns: [
      { name: "id", type: "UUID", constraints: "PRIMARY KEY", description: "Application identifier" },
      { name: "job_id", type: "UUID", constraints: "FOREIGN KEY (jobs.id)", description: "Target job listing" },
      { name: "candidate_id", type: "UUID", constraints: "FOREIGN KEY (candidate_profiles.id)", description: "Applicant profile" },
      { name: "stage", type: "ENUM", constraints: "DEFAULT 'APPLIED'", description: "APPLIED | AI_SCREENED | INTERVIEW | OFFER | REJECTED" },
      { name: "ai_match_score", type: "DECIMAL(5,2)", constraints: "NOT NULL", description: "AI engine calculated suitability match (0-100%)" },
      { name: "applied_at", type: "TIMESTAMPTZ", constraints: "DEFAULT NOW()", description: "Submission date" }
    ],
    indexes: ["CREATE INDEX idx_apps_job_candidate ON applications(job_id, candidate_id);", "CREATE INDEX idx_apps_match ON applications(ai_match_score DESC);"],
    securityNote: "Candidates can only view their own applications. Recruiters can only view applications for their company."
  }
];

export const API_ENDPOINTS: ApiEndpointSpec[] = [
  {
    method: "POST",
    path: "/api/v1/auth/register",
    service: "Authentication Service",
    description: "Registers a new job seeker or employer account on Karyab AI.",
    authRequired: false,
    rolesAllowed: ["GUEST"],
    rateLimit: "5 requests / minute",
    samplePayload: `{\n  "email": "user@karyab.ai",\n  "password": "SecurePassword123!",\n  "role": "CANDIDATE",\n  "language": "en"\n}`,
    sampleResponse: `{\n  "success": true,\n  "userId": "usr_99812",\n  "message": "Verification code sent to email."\n}`
  },
  {
    method: "POST",
    path: "/api/v1/ai/resume/optimize",
    service: "AI Resume Service",
    description: "Uses Gemini 2.5 Flash to analyze, structure, and optimize a resume for a target job role.",
    authRequired: true,
    rolesAllowed: ["CANDIDATE"],
    rateLimit: "20 requests / hour",
    samplePayload: `{\n  "rawResume": "John Doe, Senior Engineer...",\n  "targetRole": "Full Stack Engineer",\n  "targetCountry": "Afghanistan"\n}`,
    sampleResponse: `{\n  "optimizedSummary": "High-impact Full Stack Engineer...",\n  "keySkillsAdded": ["TypeScript", "Microservices"],\n  "matchScoreEstimate": 94\n}`
  },
  {
    method: "POST",
    path: "/api/v1/ai/match/candidate-job",
    service: "AI Match Engine",
    description: "Calculates multidimensional fit score between candidate vector profile and job vacancy requirements.",
    authRequired: true,
    rolesAllowed: ["EMPLOYER", "NGO", "ADMIN"],
    rateLimit: "100 requests / minute",
    samplePayload: `{\n  "candidateId": "cand_1029",\n  "jobId": "job_88301"\n}`,
    sampleResponse: `{\n  "overallScore": 91.5,\n  "breakdown": {\n    "skillsMatch": 95,\n    "experienceMatch": 90,\n    "locationFit": 85\n  },\n  "aiRecommendation": "Highly Recommended for Technical Interview"\n}`
  },
  {
    method: "GET",
    path: "/api/v1/jobs/search",
    service: "Job Engine",
    description: "Full-text search for active job vacancies with multi-parameter filtering.",
    authRequired: false,
    rolesAllowed: ["GUEST", "CANDIDATE", "EMPLOYER"],
    rateLimit: "300 requests / minute",
    sampleResponse: `{\n  "total": 128,\n  "page": 1,\n  "jobs": [\n    {\n      "id": "job_01",\n      "title": "Lead Software Architect",\n      "company": "Karyab Tech",\n      "location": "Kabul / Remote",\n      "salary": "$2,500 - $4,000 / mo"\n    }\n  ]\n}`
  }
];
