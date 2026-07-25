import React, { useState } from "react";
import {
  EducationRecord,
  ExperienceRecord,
  SkillItem,
  LanguageProficiency,
  CertificateItem,
  PortfolioProject,
  AchievementItem,
  PrivacySettings,
  AIProfileAuditResult
} from "../../types";
import { Language, TRANSLATIONS } from "../../data/translations";
import {
  User,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
  FileCheck,
  FolderGit2,
  Sparkles,
  Shield,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Code,
  Globe,
  Database,
  Lock,
  Eye,
  EyeOff,
  Download,
  Zap,
  TrendingUp,
  BookOpen,
  DollarSign,
  Star,
  Layers,
  FileText
} from "lucide-react";

interface ProfilePortfolioPageProps {
  language: Language;
}

export const ProfilePortfolioPage: React.FC<ProfilePortfolioPageProps> = ({ language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "experience"
    | "education"
    | "skills"
    | "languages"
    | "certificates"
    | "portfolio"
    | "achievements"
    | "ai-audit"
    | "privacy"
    | "db-schema"
  >("overview");

  // Personal Info
  const [personalInfo, setPersonalInfo] = useState({
    fullName: "Ahmad Rashid Mohammadi",
    headline: "Senior Microservices & Cloud Systems Architect",
    location: "Kabul, Afghanistan",
    country: "Afghanistan",
    phone: "+93 70 123 4567",
    email: "ahmad.rashid@karyab.ai",
    preferredComm: "Email & WhatsApp",
    summary:
      "Results-driven Cloud Systems Architect with over 6 years of experience building high-performance distributed systems, AI recruitment match engines, and microservices backends. Specialized in Node.js, TypeScript, PostgreSQL, and Gemini API integration.",
    objective:
      "Seeking a Principal Cloud Architect or CTO role in a tech startup or international NGO in the Middle East, Europe, or Global Remote.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
  });

  // Work Experience
  const [experiences, setExperiences] = useState<ExperienceRecord[]>([
    {
      id: "exp_1",
      jobTitle: "Lead Systems Architect",
      companyName: "Karyab Tech Solutions",
      location: "Kabul, Afghanistan",
      employmentType: "Full-time",
      startDate: "2023-01",
      endDate: "Present",
      isCurrent: true,
      responsibilities:
        "Architected enterprise recruitment microservices handling 1M+ daily candidate matches. Integrated Gemini 2.5 Flash for automated resume parsing.",
      achievements: [
        "Reduced candidate matching latency by 45% through Redis caching & vector search indexes.",
        "Engineered zero-downtime CI/CD pipeline serving 50,000+ active job seekers."
      ],
      technologiesUsed: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "Gemini API"]
    },
    {
      id: "exp_2",
      jobTitle: "Senior Full Stack Engineer",
      companyName: "Balkh Software House & AI Lab",
      location: "Mazar-i-Sharif, Afghanistan",
      employmentType: "Full-time",
      startDate: "2020-06",
      endDate: "2022-12",
      isCurrent: false,
      responsibilities:
        "Developed responsive React and Express applications for international NGO partner projects.",
      achievements: [
        "Led team of 8 engineers delivering 12 web products on schedule with 99.8% SLA uptime.",
        "Automated PDF document processing pipelines using AI OCR technology."
      ],
      technologiesUsed: ["React", "Express", "PostgreSQL", "Tailwind CSS", "AWS S3"]
    }
  ]);

  // AI Bullet Optimization modal state
  const [rawBulletNote, setRawBulletNote] = useState("");
  const [optimizedBulletResult, setOptimizedBulletResult] = useState<any>(null);
  const [isOptimizingBullet, setIsOptimizingBullet] = useState(false);

  // Education Records
  const [educations, setEducations] = useState<EducationRecord[]>([
    {
      id: "edu_1",
      degreeLevel: "Bachelor",
      institutionName: "Kabul Polytechnic University",
      fieldOfStudy: "Computer Science & Software Engineering",
      country: "Afghanistan",
      startDate: "2017-03",
      endDate: "2021-01",
      description: "Graduated top 3% of class with focus on Distributed Systems and Artificial Intelligence.",
      achievements: ["Valedictorian Honors Thesis on Neural Network Optimization.", "President of University Coding Club."],
      verificationStatus: "VERIFIED"
    },
    {
      id: "edu_2",
      degreeLevel: "Master",
      institutionName: "Kabul University - Distance Program",
      fieldOfStudy: "Information Technology & Cybersecurity",
      country: "Afghanistan",
      startDate: "2022-03",
      endDate: "2024-02",
      description: "Specialized in cloud computing security, zero-trust architecture, and OAuth 2.0 governance.",
      achievements: ["Published research paper on Cloud Security in Emerging Markets."],
      verificationStatus: "VERIFIED"
    }
  ]);

  // Skills
  const [skills, setSkills] = useState<SkillItem[]>([
    { id: "sk_1", name: "Node.js & Express", category: "Technical", level: "Expert", verificationBadge: true, testScore: 96 },
    { id: "sk_2", name: "TypeScript / React", category: "Technical", level: "Expert", verificationBadge: true, testScore: 94 },
    { id: "sk_3", name: "PostgreSQL & Prisma", category: "Technical", level: "Advanced", verificationBadge: true, testScore: 90 },
    { id: "sk_4", name: "Gemini API & LLM Integration", category: "Technical", level: "Advanced", verificationBadge: true, testScore: 92 },
    { id: "sk_5", name: "Docker & Microservices", category: "Technical", level: "Advanced", verificationBadge: true, testScore: 88 },
    { id: "sk_6", name: "System Architecture & Design", category: "Industry", level: "Expert", verificationBadge: true, testScore: 95 },
    { id: "sk_7", name: "Agile Leadership & Team Management", category: "Soft", level: "Advanced", verificationBadge: false },
    { id: "sk_8", name: "Cross-Cultural Communication", category: "Soft", level: "Expert", verificationBadge: false }
  ]);

  // Languages
  const [languages, setLanguages] = useState<LanguageProficiency[]>([
    { id: "lang_1", languageName: "English", readingLevel: "Fluent", writingLevel: "Fluent", speakingLevel: "Fluent", certification: "IELTS 7.5 Academic" },
    { id: "lang_2", languageName: "Dari / Persian", readingLevel: "Native", writingLevel: "Native", speakingLevel: "Native" },
    { id: "lang_3", languageName: "Pashto", readingLevel: "Native", writingLevel: "Native", speakingLevel: "Native" },
    { id: "lang_4", languageName: "Arabic", readingLevel: "Intermediate", writingLevel: "Intermediate", speakingLevel: "Basic" }
  ]);

  // Certificates
  const [certificates, setCertificates] = useState<CertificateItem[]>([
    {
      id: "cert_1",
      certificateName: "AWS Certified Solutions Architect - Associate",
      issuingOrg: "Amazon Web Services",
      issueDate: "2024-05",
      expirationDate: "2027-05",
      certificateId: "AWS-ASA-882910",
      documentUrl: "/docs/aws-cert.pdf",
      isVerified: true,
      aiRelevanceScore: 98
    },
    {
      id: "cert_2",
      certificateName: "Certified Kubernetes Administrator (CKA)",
      issuingOrg: "Cloud Native Computing Foundation (CNCF)",
      issueDate: "2025-01",
      expirationDate: "2028-01",
      certificateId: "CKA-991204",
      documentUrl: "/docs/cka-cert.pdf",
      isVerified: true,
      aiRelevanceScore: 95
    }
  ]);

  // Portfolio Projects
  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioProject[]>([
    {
      id: "proj_1",
      title: "Karyab AI Recruitment Microservices Suite",
      category: "Software",
      description: "Full-stack recruitment ecosystem featuring Gemini AI match engines, automated resume parsing, and multi-tenant employer portals.",
      role: "Lead Architect & Full Stack Developer",
      technologies: ["Node.js", "Express", "TypeScript", "React", "PostgreSQL", "Gemini 2.5"],
      liveUrl: "https://karyab.ai",
      githubUrl: "https://github.com/karyab-ai/core-services",
      metricsImpact: "Handled 1M+ candidate vector matches with <120ms response latency."
    },
    {
      id: "proj_2",
      title: "NGO Humanitarian Relief Distribution System",
      category: "Software",
      description: "Secure offline-first mobile and web portal for tracking aid distribution across rural provinces in Afghanistan.",
      role: "Senior Backend Developer",
      technologies: ["React Native", "Node.js", "SQLite", "PostgreSQL", "Encryption"],
      githubUrl: "https://github.com/balkhsoft/aid-tracker",
      metricsImpact: "Facilitated verification for 45,000+ vulnerable families."
    }
  ]);

  // Achievements
  const [achievements, setAchievements] = useState<AchievementItem[]>([
    {
      id: "ach_1",
      title: "National Tech Innovation First Prize",
      issuer: "Ministry of Communications & IT",
      date: "2024-11",
      type: "Award",
      description: "Awarded top honor for building AI solutions supporting employment and economic opportunity in Afghanistan."
    },
    {
      id: "ach_2",
      title: "Cloud Microservices Optimization Paper",
      issuer: "International Journal of Software Engineering",
      date: "2023-08",
      type: "Publication",
      description: "Published peer-reviewed study on reducing container cold-start delays in resource-constrained regions."
    }
  ]);

  // Privacy Settings
  const [privacy, setPrivacy] = useState<PrivacySettings>({
    profileVisibility: "PUBLIC",
    allowCvDownload: true,
    showContactPhone: true,
    showContactEmail: true,
    indexedBySearch: true
  });

  // AI Deep Audit state
  const [aiAuditResult, setAiAuditResult] = useState<AIProfileAuditResult | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);

  // Form Modal States
  const [showAddEduModal, setShowAddEduModal] = useState(false);
  const [newEdu, setNewEdu] = useState<Partial<EducationRecord>>({
    degreeLevel: "Bachelor",
    institutionName: "",
    fieldOfStudy: "",
    country: "Afghanistan",
    startDate: "2021",
    endDate: "2025",
    description: ""
  });

  const [showAddSkillModal, setShowAddSkillModal] = useState(false);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState<"Technical" | "Soft" | "Industry">("Technical");
  const [newSkillLevel, setNewSkillLevel] = useState<"Beginner" | "Intermediate" | "Advanced" | "Expert">("Intermediate");

  // Call AI Bullet Point Optimizer
  const handleOptimizeBulletWithAi = async () => {
    if (!rawBulletNote.trim()) return;
    setIsOptimizingBullet(true);
    try {
      const res = await fetch("/api/candidate/experience/ai-optimize-bullet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawNote: rawBulletNote,
          jobTitle: personalInfo.headline
        })
      });
      const data = await res.json();
      setOptimizedBulletResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsOptimizingBullet(false);
    }
  };

  // Call Deep Gemini AI Audit
  const handleRunDeepAiAudit = async () => {
    setIsAuditing(true);
    try {
      const res = await fetch("/api/candidate/ai-deep-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullProfile: {
            personalInfo,
            experiences,
            educations,
            skills,
            languages,
            certificates,
            portfolioProjects,
            achievements
          }
        })
      });
      const data = await res.json();
      setAiAuditResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Profile Identity Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img
              src={personalInfo.avatarUrl}
              alt="Candidate Avatar"
              className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500 shadow-xl shadow-emerald-950/50"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white tracking-tight">{personalInfo.fullName}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Candidate
                </span>
              </div>
              <p className="text-sm font-semibold text-emerald-400 mt-0.5">{personalInfo.headline}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-2 font-mono">
                <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-slate-500" /> {personalInfo.location}</span>
                <span>• {personalInfo.phone}</span>
                <span>• {personalInfo.email}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-center">
              <span className="text-xs text-slate-400 block font-mono">Profile Score</span>
              <span className="text-2xl font-extrabold font-mono text-emerald-400">92 / 100</span>
            </div>

            <button
              onClick={handleRunDeepAiAudit}
              disabled={isAuditing}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 via-indigo-600 to-purple-600 hover:opacity-90 text-white font-bold text-xs shadow-xl shadow-emerald-950/50 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-emerald-300 animate-spin" />
              <span>{isAuditing ? "Auditing with Gemini..." : "Run AI Career Audit"}</span>
            </button>
          </div>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "overview" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <User className="w-3.5 h-3.5" /> 1. Overview
          </button>

          <button
            onClick={() => setActiveTab("experience")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "experience" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" /> 2. Experience ({experiences.length})
          </button>

          <button
            onClick={() => setActiveTab("education")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "education" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" /> 3. Education ({educations.length})
          </button>

          <button
            onClick={() => setActiveTab("skills")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "skills" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Zap className="w-3.5 h-3.5" /> 4. Skills ({skills.length})
          </button>

          <button
            onClick={() => setActiveTab("languages")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "languages" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Languages className="w-3.5 h-3.5" /> 5. Languages ({languages.length})
          </button>

          <button
            onClick={() => setActiveTab("certificates")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "certificates" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" /> 6. Certifications ({certificates.length})
          </button>

          <button
            onClick={() => setActiveTab("portfolio")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "portfolio" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" /> 7. Portfolio Projects ({portfolioProjects.length})
          </button>

          <button
            onClick={() => setActiveTab("achievements")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "achievements" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Award className="w-3.5 h-3.5" /> 8. Achievements
          </button>

          <button
            onClick={() => setActiveTab("ai-audit")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "ai-audit" ? "bg-purple-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" /> 9. AI Audit Engine
          </button>

          <button
            onClick={() => setActiveTab("privacy")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "privacy" ? "bg-blue-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Lock className="w-3.5 h-3.5" /> 10. Privacy & Controls
          </button>

          <button
            onClick={() => setActiveTab("db-schema")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "db-schema" ? "bg-rose-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Database className="w-3.5 h-3.5" /> 11. Schema DDL
          </button>
        </div>
      </div>

      {/* SECTION 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          <div className="lg:col-span-8 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                PROFESSIONAL IDENTITY SUMMARY
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Executive Summary & Career Objectives</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1 font-mono">Professional About Me</label>
                <textarea
                  rows={4}
                  value={personalInfo.summary}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, summary: e.target.value })}
                  className="w-full p-3.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-emerald-500"
                ></textarea>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1 font-mono">Target Career Objective</label>
                <textarea
                  rows={2}
                  value={personalInfo.objective}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, objective: e.target.value })}
                  className="w-full p-3.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-200 leading-relaxed focus:outline-none focus:border-emerald-500"
                ></textarea>
              </div>
            </div>

            <button
              onClick={() => alert("Personal identity overview saved successfully!")}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-950/50"
            >
              Save Overview
            </button>
          </div>

          <div className="lg:col-span-4 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-400" />
              Identity Verification Status
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                <span>Government ID Verification</span>
                <span className="text-emerald-400 font-mono font-bold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                <span>Academic Degrees Verified</span>
                <span className="text-emerald-400 font-mono font-bold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> 2 / 2</span>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
                <span>Phone & Email Verified</span>
                <span className="text-emerald-400 font-mono font-bold flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> 100%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: EXPERIENCE */}
      {activeTab === "experience" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                  WORK EXPERIENCE & ACHIEVEMENTS
                </span>
                <h3 className="text-xl font-bold text-white mt-2">Career Employment Records</h3>
              </div>
            </div>

            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-mono text-emerald-400">{exp.companyName} • {exp.employmentType}</span>
                      <h4 className="text-base font-bold text-white mt-0.5">{exp.jobTitle}</h4>
                      <span className="text-xs text-slate-400">{exp.startDate} - {exp.endDate} • {exp.location}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{exp.responsibilities}</p>

                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase block mb-1">Key Accomplishments:</span>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.technologiesUsed.map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Bullet Point Optimizer Sidebar */}
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              AI Experience Bullet Point Writer
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Enter raw notes (e.g. "Worked with Excel sheets"). Gemini 2.5 will transform it into an action-oriented achievement statement with metric estimations.
            </p>

            <div className="space-y-3">
              <textarea
                rows={3}
                value={rawBulletNote}
                onChange={(e) => setRawBulletNote(e.target.value)}
                placeholder="E.g., Managed financial reporting and automated Excel processes..."
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              ></textarea>

              <button
                onClick={handleOptimizeBulletWithAi}
                disabled={isOptimizingBullet || !rawBulletNote.trim()}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                <span>{isOptimizingBullet ? "Transforming Note..." : "Transform with Gemini AI"}</span>
              </button>

              {optimizedBulletResult && (
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 animate-fadeIn">
                  <span className="text-xs font-mono text-emerald-400 block">AI Optimized Bullet:</span>
                  <p className="text-xs text-slate-200 font-medium leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800">
                    "{optimizedBulletResult.optimizedBullet}"
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {optimizedBulletResult.actionVerbsUsed?.map((v: string, i: number) => (
                      <span key={i} className="text-[10px] font-mono text-indigo-300 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: EDUCATION */}
      {activeTab === "education" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                ACADEMIC QUALIFICATIONS
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Verified Degrees & Institutions</h3>
            </div>

            <button
              onClick={() => setShowAddEduModal(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Education
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {educations.map((edu) => (
              <div key={edu.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-mono text-emerald-400">{edu.degreeLevel} Degree</span>
                    <h4 className="text-base font-bold text-white mt-0.5">{edu.fieldOfStudy}</h4>
                    <p className="text-xs font-semibold text-slate-300">{edu.institutionName} • {edu.country}</p>
                    <span className="text-[11px] text-slate-400 font-mono block mt-1">{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono">
                    {edu.verificationStatus}
                  </span>
                </div>

                <p className="text-xs text-slate-300">{edu.description}</p>

                {edu.achievements && edu.achievements.length > 0 && (
                  <ul className="space-y-1 text-xs text-slate-400">
                    {edu.achievements.map((ach, i) => (
                      <li key={i}>• {ach}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: SKILLS */}
      {activeTab === "skills" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                COMPETENCY MATRIX
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Technical, Soft & Industry Skills</h3>
            </div>

            <button
              onClick={() => {
                const name = prompt("Enter skill name (e.g. Kubernetes):");
                if (name) {
                  setSkills([
                    ...skills,
                    {
                      id: `sk_${Date.now()}`,
                      name,
                      category: "Technical",
                      level: "Advanced",
                      verificationBadge: true,
                      testScore: 88
                    }
                  ]);
                }
              }}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Skill
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {["Technical", "Industry", "Soft"].map((cat) => (
              <div key={cat} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold border-b border-slate-800 pb-2">
                  {cat} Skills
                </h4>
                <div className="space-y-2">
                  {skills
                    .filter((s) => s.category === cat)
                    .map((s) => (
                      <div key={s.id} className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                        <div>
                          <span className="font-bold text-white block">{s.name}</span>
                          <span className="text-[10px] font-mono text-slate-400">{s.level} Level</span>
                        </div>
                        {s.verificationBadge && (
                          <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-mono text-[10px]">
                            Verified {s.testScore}%
                          </span>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 5: LANGUAGES */}
      {activeTab === "languages" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              LINGUISTIC PROFICIENCY
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Language Matrix (Multilingual)</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {languages.map((lang) => (
              <div key={lang.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="text-base font-bold text-white">{lang.languageName}</h4>
                  {lang.certification && (
                    <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800">
                      {lang.certification}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 text-center pt-2 font-mono text-xs">
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Reading</span>
                    <span className="text-emerald-400 font-bold">{lang.readingLevel}</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Writing</span>
                    <span className="text-emerald-400 font-bold">{lang.writingLevel}</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Speaking</span>
                    <span className="text-emerald-400 font-bold">{lang.speakingLevel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 6: CERTIFICATES */}
      {activeTab === "certificates" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              PROFESSIONAL CREDENTIALS
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Certifications & Training Licenses</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certificates.map((cert) => (
              <div key={cert.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-indigo-400">{cert.issuingOrg}</span>
                    <h4 className="text-base font-bold text-white mt-0.5">{cert.certificateName}</h4>
                    <span className="text-[11px] font-mono text-slate-400 block mt-1">ID: {cert.certificateId}</span>
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono">
                    AI Match Value: {cert.aiRelevanceScore}%
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span>Issued: {cert.issueDate} • Expires: {cert.expirationDate || "Never"}</span>
                  <a href={cert.documentUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline flex items-center gap-1">
                    <ExternalLink className="w-3.5 h-3.5" /> Document
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 7: PORTFOLIO PROJECTS */}
      {activeTab === "portfolio" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
              ENGINEERING & WORK PORTFOLIO
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Project Showcases & Case Studies</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioProjects.map((p) => (
              <div key={p.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-indigo-400">{p.category} Project</span>
                    <h4 className="text-lg font-bold text-white mt-0.5">{p.title}</h4>
                    <span className="text-xs text-emerald-400 block">Role: {p.role}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{p.description}</p>

                {p.metricsImpact && (
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono text-emerald-400">
                    Impact: {p.metricsImpact}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {p.technologies.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2 text-xs font-mono">
                  {p.githubUrl && (
                    <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline flex items-center gap-1">
                      <FolderGit2 className="w-3.5 h-3.5" /> GitHub Repository
                    </a>
                  )}
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline flex items-center gap-1">
                      <ExternalLink className="w-3.5 h-3.5" /> Live Production
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 8: ACHIEVEMENTS */}
      {activeTab === "achievements" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
              HONORS & AWARDS
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Recognitions & Publications</h3>
          </div>

          <div className="space-y-4">
            {achievements.map((ach) => (
              <div key={ach.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="text-base font-bold text-white">{ach.title}</h4>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-800">
                    {ach.type}
                  </span>
                </div>
                <span className="text-xs text-slate-400 block">{ach.issuer} • {ach.date}</span>
                <p className="text-xs text-slate-300">{ach.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 9: AI AUDIT ENGINE */}
      {activeTab === "ai-audit" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2.5 py-1 rounded border border-purple-800">
              GEMINI 2.5 FLASH DEEP CAREER ANALYZER
            </span>
            <h3 className="text-xl font-bold text-white mt-2">AI Profile Completeness & Market Value</h3>
          </div>

          {aiAuditResult ? (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-xs font-mono text-slate-400 block">Profile Score</span>
                  <span className="text-3xl font-extrabold font-mono text-emerald-400 mt-1 block">
                    {aiAuditResult.profileScore}%
                  </span>
                </div>

                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-xs font-mono text-slate-400 block">ATS Readiness</span>
                  <span className="text-3xl font-extrabold font-mono text-indigo-400 mt-1 block">
                    {aiAuditResult.atsReadinessScore}%
                  </span>
                </div>

                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-xs font-mono text-slate-400 block">Estimated Market Salary</span>
                  <span className="text-lg font-bold font-mono text-purple-400 mt-1 block">
                    {aiAuditResult.estimatedSalaryRange}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold">Key Profile Strengths</h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {aiAuditResult.strengths?.map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-mono uppercase text-amber-400 font-bold">AI Skill Gaps to Master</h4>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {aiAuditResult.skillGapsToLearn?.map((sg, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg bg-amber-950 border border-amber-800 text-xs font-mono text-amber-300">
                        + {sg}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-500 text-xs space-y-4">
              <p>Click below to execute deep Gemini profile analysis across your entire career identity.</p>
              <button
                onClick={handleRunDeepAiAudit}
                disabled={isAuditing}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-xs"
              >
                {isAuditing ? "Auditing Profile..." : "Run AI Deep Career Audit"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* SECTION 10: PRIVACY CONTROLS */}
      {activeTab === "privacy" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-blue-400 bg-blue-950 px-2.5 py-1 rounded border border-blue-800">
              PRIVACY & VISIBILITY GOVERNANCE
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Data Protection & Employer Visibility</h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">Profile Visibility Scope</h4>
                <p className="text-slate-400 mt-0.5">Control who can discover your professional profile and vector match scores.</p>
              </div>
              <select
                value={privacy.profileVisibility}
                onChange={(e) => setPrivacy({ ...privacy, profileVisibility: e.target.value as any })}
                className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono"
              >
                <option value="PUBLIC">Public (All Users & Employers)</option>
                <option value="EMPLOYERS_ONLY">Verified Employers Only</option>
                <option value="PRIVATE">Private (Only Me)</option>
              </select>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">Allow Direct Resume PDF Download</h4>
                <p className="text-slate-400 mt-0.5">Employers can download your standardized CV document directly.</p>
              </div>
              <input
                type="checkbox"
                checked={privacy.allowCvDownload}
                onChange={(e) => setPrivacy({ ...privacy, allowCvDownload: e.target.checked })}
                className="accent-emerald-500 w-5 h-5 rounded cursor-pointer"
              />
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">Show Phone Number to Verified Recruiters</h4>
                <p className="text-slate-400 mt-0.5">Allow recruiters to initiate direct contact via phone or SMS.</p>
              </div>
              <input
                type="checkbox"
                checked={privacy.showContactPhone}
                onChange={(e) => setPrivacy({ ...privacy, showContactPhone: e.target.checked })}
                className="accent-emerald-500 w-5 h-5 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* SECTION 11: DATABASE SCHEMA */}
      {activeTab === "db-schema" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-rose-400 bg-rose-950 px-2.5 py-1 rounded border border-rose-800">
              POSTGRESQL + PRISMA DDL SCHEMA
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Career Identity & Portfolio Database Architecture</h3>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
            <pre>
{`// schema.prisma - Career Identity & Portfolio Subsystem

model CandidateProfile {
  id               String       @id @default(uuid())
  userId           String       @unique
  fullName         String
  headline         String
  location         String
  country          String
  phone            String
  email            String
  summary          String       @db.Text
  objective        String       @db.Text
  profileScore     Int          @default(0)
  
  educations       Education[]
  experiences      Experience[]
  skills           CandidateSkill[]
  languages        Language[]
  certificates     Certificate[]
  projects         PortfolioProject[]
  achievements     Achievement[]
  privacy          PrivacySetting?
  
  createdAt        DateTime     @default(now())
  updatedAt        DateTime     @updatedAt
}

model Education {
  id               String       @id @default(uuid())
  profileId        String
  profile          CandidateProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  degreeLevel      String
  institutionName  String
  fieldOfStudy     String
  country          String
  startDate        String
  endDate          String
  description      String?
  verificationStatus String    @default("UNVERIFIED")
}

model Experience {
  id               String       @id @default(uuid())
  profileId        String
  profile          CandidateProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  jobTitle         String
  companyName      String
  location         String
  employmentType   String
  startDate        String
  endDate          String
  isCurrent        Boolean      @default(false)
  responsibilities String       @db.Text
  achievements     String[]
  technologiesUsed String[]
}

model CandidateSkill {
  id               String       @id @default(uuid())
  profileId        String
  profile          CandidateProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  name             String
  category         String       // Technical, Soft, Industry
  level            String       // Beginner, Intermediate, Advanced, Expert
  verificationBadge Boolean     @default(false)
  testScore        Int?
}

model Language {
  id               String       @id @default(uuid())
  profileId        String
  profile          CandidateProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  languageName     String
  readingLevel     String
  writingLevel     String
  speakingLevel    String
  certification    String?
}

model Certificate {
  id               String       @id @default(uuid())
  profileId        String
  profile          CandidateProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  certificateName  String
  issuingOrg       String
  issueDate        String
  expirationDate   String?
  certificateId    String?
  documentUrl      String?
  isVerified       Boolean      @default(false)
  aiRelevanceScore Int          @default(0)
}

model PortfolioProject {
  id               String       @id @default(uuid())
  profileId        String
  profile          CandidateProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  title            String
  category         String       // Software, Research, Business, Engineering, Creative
  description      String       @db.Text
  role             String
  technologies     String[]
  liveUrl          String?
  githubUrl        String?
  metricsImpact    String?
}

model Achievement {
  id               String       @id @default(uuid())
  profileId        String
  profile          CandidateProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  title            String
  issuer           String
  date             String
  type             String       // Award, Publication, Honor, Competition
  description      String
}

model PrivacySetting {
  id               String       @id @default(uuid())
  profileId        String       @unique
  profile          CandidateProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
  profileVisibility String      @default("PUBLIC")
  allowCvDownload  Boolean      @default(true)
  showContactPhone Boolean      @default(true)
  showContactEmail Boolean      @default(true)
  indexedBySearch  Boolean      @default(true)
}`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
