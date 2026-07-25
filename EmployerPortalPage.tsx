import React, { useState, useEffect } from "react";
import {
  Building2,
  Briefcase,
  Users,
  Search,
  Sparkles,
  BarChart3,
  Calendar,
  MessageSquare,
  ShieldCheck,
  Award,
  CheckCircle2,
  AlertCircle,
  Plus,
  Send,
  FileText,
  UserCheck,
  TrendingUp,
  Settings,
  CreditCard,
  Database,
  Lock,
  ChevronRight,
  Zap,
  Check,
  RefreshCw,
  Mail,
  Phone,
  Video,
  Clock,
  Layers,
  Star,
  Tag,
  Eye,
  Trash2,
  Edit3
} from "lucide-react";
import {
  CompanyProfile,
  EmployerUser,
  EmployerJob,
  AiJobGenResponse,
  CandidateMatchRanking,
  AtsApplicant,
  ScheduledInterview,
  RecruitmentAnalyticsData,
  EmployerSubscriptionPlan
} from "../../types";

import { Language, TRANSLATIONS } from "../../data/translations";
import { useAuth } from "../../context/AuthContext";

interface EmployerPortalPageProps {
  language?: Language;
}

export const EmployerPortalPage: React.FC<EmployerPortalPageProps> = ({ language = "en" }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  const { token, user } = useAuth();
  const [publishError, setPublishError] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "ATS_PIPELINE" | "AI_MATCHING" | "JOB_WIZARD" | "COMPANY_PROFILE" | "INTERVIEWS" | "MESSAGING" | "ANALYTICS" | "TEAM_RBAC" | "SUBSCRIPTION" | "DB_SCHEMA"
  >("ATS_PIPELINE");

  // State: Company Profile
  const [company, setCompany] = useState<CompanyProfile>({
    id: "comp_101",
    name: "Karyab Enterprise Systems & UNHCR Partner",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000",
    industry: "Information Technology & Global Development",
    website: "https://karyab-enterprise.org",
    location: "Kabul, Afghanistan & Dubai, UAE",
    foundedYear: 2021,
    companySize: "100-500 Employees",
    description: "Leading enterprise AI technology platform supporting career mobility, software infrastructure, and humanitarian recruitment across Central Asia.",
    mission: "To empower global talent and organizations through transparent, AI-powered hiring ecosystems.",
    vision: "To eliminate economic friction in global recruitment.",
    benefits: ["Competitive Salary in USD", "Remote Work Flexibility", "Comprehensive Health Insurance", "Learning & Certification Budget"],
    cultureHighlights: ["Continuous Learning", "Diverse Global Team", "Mission-Driven Technology"],
    verificationStatus: "VERIFIED",
    trustScore: 99,
    isVerifiedBadge: true
  });

  // State: Jobs List
  const [jobs, setJobs] = useState<EmployerJob[]>([
    {
      id: "job_1",
      companyId: "comp_101",
      title: "Senior Full Stack Systems Architect",
      department: "Cloud Engineering",
      location: "Kabul / Remote",
      employmentType: "FULL_TIME",
      salaryRange: "$3,500 - $5,000 / month",
      currency: "USD",
      description: "Leading microservices architecture and high-scale PostgreSQL backend systems.",
      requirements: ["5+ years TypeScript/Node.js", "PostgreSQL database optimization", "Kubernetes & Cloud Run"],
      education: "Bachelor's or Master's in Computer Science",
      experienceLevel: "Senior",
      skills: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "Kubernetes"],
      benefits: ["Remote work", "USD Salary", "Health Coverage"],
      status: "ACTIVE",
      viewsCount: 1420,
      applicantsCount: 48,
      createdAt: "2026-07-10"
    },
    {
      id: "job_2",
      companyId: "comp_101",
      title: "AI & Machine Learning Engineer",
      department: "Artificial Intelligence",
      location: "Herat / Remote",
      employmentType: "FULL_TIME",
      salaryRange: "$3,000 - $4,500 / month",
      currency: "USD",
      description: "Designing RAG pipelines and Gemini LLM integrations for candidate matching.",
      requirements: ["Python & PyTorch", "LLM Fine-tuning", "Vector Databases (pgvector/Pinecone)"],
      education: "Master's in AI/CS",
      experienceLevel: "Mid-Senior",
      skills: ["Python", "Gemini API", "PyTorch", "PostgreSQL", "Vector Search"],
      benefits: ["Equipment allowance", "Flexible hours"],
      status: "ACTIVE",
      viewsCount: 980,
      applicantsCount: 32,
      createdAt: "2026-07-15"
    }
  ]);

  // State: AI Job Generator
  const [genJobTitle, setGenJobTitle] = useState("Lead DevOps & Cloud Security Engineer");
  const [genDept, setGenDept] = useState("Infrastructure Security");
  const [genLocation, setGenLocation] = useState("Kabul / Hybrid");
  const [genNotes, setGenNotes] = useState("AWS, Kubernetes, Terraform, SOC2 Compliance");
  const [aiGeneratedJd, setAiGeneratedJd] = useState<AiJobGenResponse | null>(null);
  const [isGeneratingJd, setIsGeneratingJd] = useState(false);

  // State: ATS Applicants
  const [applicants, setApplicants] = useState<AtsApplicant[]>([
    {
      id: "app_1",
      jobId: "job_1",
      jobTitle: "Senior Full Stack Systems Architect",
      candidateName: "Ahmad Mohammadi",
      candidateTitle: "Senior Full Stack Architect",
      email: "ahmad.mohammadi@karyab.dev",
      phone: "+993 61 234 567",
      stage: "SHORTLISTED",
      matchScore: 98,
      resumeUrl: "https://karyab.ai/resumes/ahmad_mohammadi.pdf",
      coverLetter: "I have 6+ years of experience refactoring monolithic systems into gRPC microservices with 99.99% uptime.",
      appliedAt: "2026-07-18",
      notes: ["Top candidate for tech lead position.", "Passed initial screening."],
      tags: ["TypeScript", "Top 1%", "Verified"]
    },
    {
      id: "app_2",
      jobId: "job_1",
      jobTitle: "Senior Full Stack Systems Architect",
      candidateName: "Sara Rahimi",
      candidateTitle: "Lead Backend Specialist",
      email: "sara.rahimi@karyab.dev",
      phone: "+993 62 876 543",
      stage: "REVIEWING",
      matchScore: 94,
      resumeUrl: "https://karyab.ai/resumes/sara_rahimi.pdf",
      coverLetter: "Passionate about high-throughput database tuning and automated CI/CD pipelines.",
      appliedAt: "2026-07-19",
      notes: ["Strong backend background."],
      tags: ["Python", "PostgreSQL"]
    },
    {
      id: "app_3",
      jobId: "job_2",
      jobTitle: "AI & Machine Learning Engineer",
      candidateName: "Ali Karimi",
      candidateTitle: "ML Systems Specialist",
      email: "ali.karimi@karyab.dev",
      phone: "+993 63 112 233",
      stage: "INTERVIEW",
      matchScore: 91,
      resumeUrl: "https://karyab.ai/resumes/ali_karimi.pdf",
      coverLetter: "Expertise in vector search embeddings and Gemini AI integrations.",
      appliedAt: "2026-07-20",
      notes: ["Scheduled for technical interview on Friday."],
      tags: ["Gemini API", "PyTorch"]
    }
  ]);

  // State: AI Candidate Match Rankings
  const [candidateRankings, setCandidateRankings] = useState<CandidateMatchRanking[]>([]);
  const [isRankingLoading, setIsRankingLoading] = useState(false);

  // State: Scheduled Interviews
  const [interviews, setInterviews] = useState<ScheduledInterview[]>([
    {
      id: "int_1",
      applicantId: "app_3",
      candidateName: "Ali Karimi",
      jobTitle: "AI & Machine Learning Engineer",
      stageName: "Technical Deep Dive",
      scheduledAt: "2026-07-25T14:00:00Z",
      durationMinutes: 45,
      videoLink: "https://meet.karyab.ai/room-ai-deep-dive-101",
      interviewers: ["Amina Al-Hassan", "Karyab AI Lead"],
      status: "SCHEDULED"
    }
  ]);

  // State: Analytics
  const [analytics, setAnalytics] = useState<RecruitmentAnalyticsData | null>(null);

  // State: Subscription Plan
  const [subscription, setSubscription] = useState<EmployerSubscriptionPlan | null>(null);

  // Load analytics & subscription on mount
  useEffect(() => {
    fetch("/api/employer/analytics")
      .then((res) => res.json())
      .then((data) => setAnalytics(data))
      .catch((err) => console.error(err));

    fetch("/api/employer/subscription")
      .then((res) => res.json())
      .then((data) => setSubscription(data))
      .catch((err) => console.error(err));
  }, []);

  // Handlers
  const handleGenerateJd = async () => {
    setIsGeneratingJd(true);
    try {
      const res = await fetch("/api/employer/generate-job-description", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle: genJobTitle,
          department: genDept,
          location: genLocation,
          employmentType: "FULL_TIME",
          keyRequirements: genNotes
        })
      });
      const data = await res.json();
      setAiGeneratedJd(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingJd(false);
    }
  };

  const handleRankCandidates = async (jobId: string) => {
    setIsRankingLoading(true);
    try {
      const res = await fetch("/api/employer/rank-candidates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId, jobRequirements: { title: "Senior Full Stack Systems Architect" } })
      });
      const data = await res.json();
      if (data.rankings) {
        setCandidateRankings(data.rankings);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRankingLoading(false);
    }
  };

  const handleUpdateStage = async (applicantId: string, newStage: AtsApplicant["stage"]) => {
    try {
      await fetch("/api/employer/update-ats-stage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ applicantId, newStage })
      });
      setApplicants((prev) =>
        prev.map((app) => (app.id === applicantId ? { ...app, stage: newStage } : app))
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <img
              src={company.logo}
              alt={company.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500/30 shadow-lg shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  VERIFIED ORGANIZATIONAL PARTNER
                </span>
                <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 text-[10px] font-mono">
                  TRUST SCORE: {company.trustScore}/100
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight mt-2 flex items-center gap-2">
                {company.name}
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                {company.industry} • {company.location} • {company.companySize}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 shrink-0">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-mono block">CURRENT PLAN</span>
              <span className="text-xs font-bold text-emerald-400 uppercase">{subscription?.planTier || "PROFESSIONAL"} PLAN</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">
                {subscription?.usage?.jobsPosted || 12}/{subscription?.jobPostingLimit || 25} Jobs Posted
              </span>
            </div>
            <CreditCard className="w-8 h-8 text-emerald-400" />
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            onClick={() => setActiveTab("ATS_PIPELINE")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "ATS_PIPELINE"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Applicant Tracking System (ATS)</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("AI_MATCHING");
              if (candidateRankings.length === 0) handleRankCandidates("job_1");
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "AI_MATCHING"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>AI Candidate Ranking Engine</span>
          </button>

          <button
            onClick={() => setActiveTab("JOB_WIZARD")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "JOB_WIZARD"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Job Creator & AI Description</span>
          </button>

          <button
            onClick={() => setActiveTab("INTERVIEWS")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "INTERVIEWS"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Interview Scheduling</span>
          </button>

          <button
            onClick={() => setActiveTab("ANALYTICS")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "ANALYTICS"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Recruitment Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab("COMPANY_PROFILE")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "COMPANY_PROFILE"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Company Branding</span>
          </button>

          <button
            onClick={() => setActiveTab("TEAM_RBAC")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "TEAM_RBAC"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Team Access (RBAC)</span>
          </button>

          <button
            onClick={() => setActiveTab("SUBSCRIPTION")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "SUBSCRIPTION"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Subscriptions & Usage</span>
          </button>

          <button
            onClick={() => setActiveTab("DB_SCHEMA")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "DB_SCHEMA"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Database className="w-4 h-4" />
            <span>DDL Schema</span>
          </button>
        </div>
      </div>

      {/* TAB 1: ATS APPLICANT TRACKING PIPELINE */}
      {activeTab === "ATS_PIPELINE" && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                <span>Applicant Tracking System (ATS) Pipeline</span>
              </h3>
              <p className="text-xs text-slate-400">
                Track candidate applications, review resumes, assign interview stages, and manage recruitment pipeline flow.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">Total Candidates:</span>
              <span className="px-2.5 py-1 rounded bg-slate-900 text-emerald-400 font-bold font-mono text-xs border border-slate-800">
                {applicants.length} Active
              </span>
            </div>
          </div>

          {/* Pipeline Stages KanBan Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {(["NEW", "REVIEWING", "SHORTLISTED", "INTERVIEW", "SELECTED", "REJECTED"] as const).map((stageName) => {
              const stageApplicants = applicants.filter((a) => a.stage === stageName);
              return (
                <div key={stageName} className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-[11px] font-bold font-mono text-white tracking-wider uppercase">
                      {stageName.replace("_", " ")}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-950 text-emerald-400 text-[10px] font-mono font-bold border border-slate-800">
                      {stageApplicants.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {stageApplicants.length > 0 ? (
                      stageApplicants.map((applicant) => (
                        <div
                          key={applicant.id}
                          className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 hover:border-emerald-500/50 transition-all shadow-md"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="text-xs font-bold text-white">{applicant.candidateName}</h4>
                              <p className="text-[10px] text-slate-400">{applicant.candidateTitle}</p>
                            </div>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/30">
                              {applicant.matchScore}%
                            </span>
                          </div>

                          <p className="text-[10px] text-slate-300 font-sans line-clamp-2 italic">
                            "{applicant.coverLetter}"
                          </p>

                          <div className="flex flex-wrap gap-1">
                            {applicant.tags?.map((t, i) => (
                              <span key={i} className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 text-[9px] font-mono">
                                #{t}
                              </span>
                            ))}
                          </div>

                          {/* Move Stage Selector */}
                          <div className="pt-2 border-t border-slate-900 flex items-center justify-between">
                            <span className="text-[9px] text-slate-500 font-mono">Move to:</span>
                            <select
                              value={applicant.stage}
                              onChange={(e) => handleUpdateStage(applicant.id, e.target.value as any)}
                              className="bg-slate-900 text-emerald-400 text-[10px] p-1 rounded border border-slate-800 focus:outline-none"
                            >
                              <option value="NEW">New</option>
                              <option value="REVIEWING">Reviewing</option>
                              <option value="SHORTLISTED">Shortlisted</option>
                              <option value="INTERVIEW">Interview</option>
                              <option value="SELECTED">Selected</option>
                              <option value="REJECTED">Rejected</option>
                            </select>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-8 text-center text-slate-600 text-[10px] font-mono">
                        No applicants in this stage
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: AI CANDIDATE MATCHING ENGINE */}
      {activeTab === "AI_MATCHING" && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <span>AI Candidate Matching & Ranking Engine</span>
              </h3>
              <p className="text-xs text-slate-400">
                Vector similarity scoring and deep profile analysis rank top talent for your active job postings automatically.
              </p>
            </div>

            <button
              onClick={() => handleRankCandidates("job_1")}
              disabled={isRankingLoading}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-emerald-900/30 transition-all disabled:opacity-50"
            >
              {isRankingLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Analyzing Candidate Vectors...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Re-run AI Candidate Ranking</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {candidateRankings.map((candidate) => (
              <div key={candidate.candidateId} className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-emerald-500/50 transition-all shadow-xl">
                <div className="flex items-center gap-4">
                  <img
                    src={candidate.photo}
                    alt={candidate.name}
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-800"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{candidate.name}</h4>
                    <p className="text-xs text-slate-400">{candidate.title}</p>
                    <span className="text-[10px] text-slate-500 font-mono block mt-0.5">{candidate.location}</span>
                  </div>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-slate-400">Match Accuracy</span>
                    <span className="text-lg font-extrabold text-emerald-400 font-mono">{candidate.matchPercentage}%</span>
                  </div>
                  <p className="text-xs text-slate-300 italic">"{candidate.matchReason}"</p>
                </div>

                {/* Score Breakdown Bar */}
                <div className="space-y-1.5 text-[10px]">
                  <div className="flex justify-between text-slate-400">
                    <span>Skills Match</span>
                    <span className="font-mono text-emerald-400">{candidate.matchBreakdown?.skillsMatch}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${candidate.matchBreakdown?.skillsMatch}%` }}></div>
                  </div>

                  <div className="flex justify-between text-slate-400 pt-1">
                    <span>Experience Depth</span>
                    <span className="font-mono text-blue-400">{candidate.matchBreakdown?.experienceMatch}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${candidate.matchBreakdown?.experienceMatch}%` }}></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Top Skills</span>
                  <div className="flex flex-wrap gap-1">
                    {candidate.topSkills?.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] border border-emerald-500/30">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveTab("ATS_PIPELINE");
                  }}
                  className="w-full py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl border border-slate-800 transition-all"
                >
                  View Profile in ATS Pipeline
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ADVANCED JOB CREATION WIZARD & AI DESCRIPTION GENERATOR */}
      {activeTab === "JOB_WIZARD" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-400" />
              <span>Job Creator & AI Assistant</span>
            </h3>
            <p className="text-xs text-slate-400">
              Input basic requirements to let Karyab AI generate high-converting job vacancies, required skills, and SEO keywords.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Job Title</label>
                <input
                  type="text"
                  value={genJobTitle}
                  onChange={(e) => setGenJobTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Department</label>
                <input
                  type="text"
                  value={genDept}
                  onChange={(e) => setGenDept(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Location</label>
                <input
                  type="text"
                  value={genLocation}
                  onChange={(e) => setGenLocation(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Key Requirements / Notes</label>
                <textarea
                  rows={3}
                  value={genNotes}
                  onChange={(e) => setGenNotes(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                ></textarea>
              </div>

              <button
                onClick={handleGenerateJd}
                disabled={isGeneratingJd}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all disabled:opacity-50"
              >
                {isGeneratingJd ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Writing Professional Job Description...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Job Description with AI</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white">AI-Generated Job Vacancy Preview</h3>

            {aiGeneratedJd ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-emerald-950/30 p-4 rounded-xl border border-emerald-500/30">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">Attractive Vacancy Callout</span>
                  <p className="text-xs text-slate-200 mt-1">{aiGeneratedJd.attractiveVacancyText}</p>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                  <h4 className="text-sm font-bold text-white">{aiGeneratedJd.jobTitle}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{aiGeneratedJd.generatedDescription}</p>

                  <div className="space-y-1">
                    <span className="text-xs font-bold text-emerald-400 block">Key Responsibilities</span>
                    <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                      {aiGeneratedJd.responsibilities?.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1 pt-2">
                    <span className="text-xs font-bold text-blue-400 block">Requirements & Qualifications</span>
                    <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                      {aiGeneratedJd.requirements?.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {publishError && (
                  <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800 text-xs text-rose-300">{publishError}</div>
                )}

                <button
                  disabled={isPublishing}
                  onClick={async () => {
                    setPublishError(null);

                    const localJob: EmployerJob = {
                      id: `job_${Date.now()}`,
                      companyId: company.id,
                      title: aiGeneratedJd.jobTitle,
                      department: genDept,
                      location: genLocation,
                      employmentType: "FULL_TIME",
                      salaryRange: "$3,000 - $4,500 / month",
                      currency: "USD",
                      description: aiGeneratedJd.generatedDescription,
                      requirements: aiGeneratedJd.requirements,
                      education: "Bachelor's Degree",
                      experienceLevel: "Senior",
                      skills: aiGeneratedJd.skills,
                      benefits: ["Health Insurance", "Remote Flexibility"],
                      status: "ACTIVE",
                      viewsCount: 0,
                      applicantsCount: 0,
                      createdAt: new Date().toISOString().split("T")[0]
                    };

                    if (!token || !user || user.role !== "EMPLOYER") {
                      setPublishError(
                        language === "fa"
                          ? "برای انتشار یک آگهی واقعی که در جست‌وجوی شغل نمایش داده شود، باید با یک حساب کارفرما وارد شوید (از بخش ورود/ثبت‌نام)."
                          : "Sign in with an Employer account (see the Identity/Auth tab) to publish a real job that appears in job search."
                      );
                      // Still reflect it locally so the demo UI keeps working.
                      setJobs([...jobs, localJob]);
                      setActiveTab("ATS_PIPELINE");
                      return;
                    }

                    setIsPublishing(true);
                    try {
                      const res = await fetch("/api/employer/jobs", {
                        method: "POST",
                        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                        body: JSON.stringify({
                          title: aiGeneratedJd.jobTitle,
                          companyName: company.name,
                          department: genDept,
                          location: genLocation,
                          isRemote: genLocation.toLowerCase().includes("remote"),
                          employmentType: "FULL_TIME",
                          salaryRange: "$3,000 - $4,500 / month",
                          category: genDept,
                          description: aiGeneratedJd.generatedDescription,
                          requirements: aiGeneratedJd.requirements,
                          skills: aiGeneratedJd.skills,
                          experienceLevel: "Senior"
                        })
                      });
                      const data = await res.json();
                      if (!res.ok) throw new Error(data.error || "Failed to publish job");
                      setJobs([...jobs, { ...localJob, id: data.job.id }]);
                      setActiveTab("ATS_PIPELINE");
                    } catch (err: any) {
                      setPublishError(err.message || "Failed to publish job.");
                    } finally {
                      setIsPublishing(false);
                    }
                  }}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg transition-all disabled:opacity-50"
                >
                  {isPublishing ? "Publishing..." : "Publish Active Job Posting"}
                </button>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-500 text-xs">
                Fill in job parameters and click 'Generate Job Description with AI'
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: INTERVIEW SCHEDULING */}
      {activeTab === "INTERVIEWS" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <span>Interview Scheduling & Calendar Hub</span>
              </h3>
              <p className="text-xs text-slate-400">
                Schedule video calls, send calendar invites, and record interviewer evaluation scorecards.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {interviews.map((interview) => (
              <div key={interview.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{interview.candidateName}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono">
                      {interview.stageName}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{interview.jobTitle}</p>
                  <p className="text-xs text-emerald-400 font-mono flex items-center gap-1 mt-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(interview.scheduledAt).toLocaleString()} ({interview.durationMinutes} Mins)</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={interview.videoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-lg transition-all"
                  >
                    <Video className="w-4 h-4" />
                    <span>Join Video Room</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: RECRUITMENT ANALYTICS DASHBOARD */}
      {activeTab === "ANALYTICS" && analytics && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Active Jobs</span>
              <span className="text-3xl font-extrabold text-emerald-400 font-mono block my-1">{analytics.totalActiveJobs}</span>
            </div>

            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Total Applications</span>
              <span className="text-3xl font-extrabold text-blue-400 font-mono block my-1">{analytics.totalApplicants}</span>
            </div>

            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Avg Time-to-Hire</span>
              <span className="text-3xl font-extrabold text-indigo-400 font-mono block my-1">{analytics.avgTimeToHireDays} Days</span>
            </div>

            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Offer Acceptance Rate</span>
              <span className="text-3xl font-extrabold text-purple-400 font-mono block my-1">{analytics.offerAcceptanceRate}%</span>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>AI Strategic Recruitment Insights</span>
            </h3>

            <div className="space-y-2">
              {analytics.aiInsights?.map((insight, i) => (
                <div key={i} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{insight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: COMPANY PROFILE BRANDING */}
      {activeTab === "COMPANY_PROFILE" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <span>Company Branding & Verified Profile</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-emerald-400 block uppercase">Mission Statement</span>
              <p className="text-xs text-slate-300 leading-relaxed">{company.mission}</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-blue-400 block uppercase">Vision Statement</span>
              <p className="text-xs text-slate-300 leading-relaxed">{company.vision}</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: TEAM RBAC ACCESS */}
      {activeTab === "TEAM_RBAC" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <span>Team Access & Role-Based Permissions (RBAC)</span>
          </h3>
          <p className="text-xs text-slate-400">
            Manage recruitment team members with specific roles: Company Owner, HR Manager, Recruiter, and Interviewer.
          </p>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-white block">Amina Al-Hassan</span>
                <span className="text-[10px] text-slate-400">amina@karyab-enterprise.org</span>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px] border border-emerald-500/30">
                COMPANY OWNER
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: SUBSCRIPTION & USAGE */}
      {activeTab === "SUBSCRIPTION" && subscription && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-emerald-400" />
            <span>Employer Subscription & Plan Usage</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
              <span className="text-xs font-mono text-slate-400 block">FREE PLAN</span>
              <span className="text-2xl font-bold text-white">$0 / month</span>
              <p className="text-xs text-slate-400">Basic job postings and manual applicant viewing.</p>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl border-2 border-emerald-500/50 space-y-4 shadow-xl">
              <span className="text-xs font-mono text-emerald-400 font-bold block">PROFESSIONAL PLAN (ACTIVE)</span>
              <span className="text-2xl font-bold text-white">$149 / month</span>
              <p className="text-xs text-slate-300">AI job description writer, candidate ranking, and ATS pipeline.</p>
            </div>

            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
              <span className="text-xs font-mono text-blue-400 block">ENTERPRISE PLAN</span>
              <span className="text-2xl font-bold text-white">Custom Pricing</span>
              <p className="text-xs text-slate-400">Unlimited job posts, custom AI models, and dedicated HR support.</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 9: POSTGRESQL DDL SCHEMA */}
      {activeTab === "DB_SCHEMA" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <span>Employer Portal PostgreSQL DDL & Database Architecture</span>
          </h3>

          <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto leading-relaxed">
{`-- KARYAB AI EMPLOYER RECRUITMENT PORTAL POSTGRESQL DDL

CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  logo_url TEXT,
  industry VARCHAR(100),
  website VARCHAR(255),
  location VARCHAR(255),
  company_size VARCHAR(50),
  verification_status VARCHAR(50) DEFAULT 'VERIFIED',
  trust_score INT DEFAULT 99,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE company_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) CHECK (role IN ('OWNER', 'HR_MANAGER', 'RECRUITER', 'INTERVIEWER')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  department VARCHAR(100),
  location VARCHAR(255),
  employment_type VARCHAR(50),
  salary_range VARCHAR(100),
  description TEXT,
  status VARCHAR(50) DEFAULT 'ACTIVE',
  views_count INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE applicants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  candidate_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  stage VARCHAR(50) DEFAULT 'NEW',
  match_score INT DEFAULT 95,
  resume_url TEXT,
  cover_letter TEXT,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);`}
          </pre>
        </div>
      )}
    </div>
  );
};
