import React, { useState } from "react";
import {
  CoverLetterStyle,
  CoverLetterDocument,
  JobAnalysisResult,
  CompanyIntelligenceResult,
  ApplicationMessageDocument,
  ApplicationTrackerItem,
  ApplicationStatus
} from "../../types";
import {
  FileText,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Download,
  Share2,
  Copy,
  Plus,
  Trash2,
  Edit3,
  Eye,
  RefreshCw,
  Globe,
  Award,
  Briefcase,
  GraduationCap,
  Languages,
  Code,
  Layers,
  Search,
  Printer,
  ChevronRight,
  Database,
  Cpu,
  ShieldCheck,
  Check,
  Mail,
  Building2,
  Send,
  MessageSquare,
  BarChart3,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react";

import { Language, TRANSLATIONS } from "../../data/translations";

interface AiCoverLetterPageProps {
  language?: Language;
}

export const AiCoverLetterPage: React.FC<AiCoverLetterPageProps> = ({ language = "en" }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | "generator"
    | "job-analysis"
    | "company-intel"
    | "styles"
    | "emails"
    | "rewriter"
    | "tracker"
    | "db-schema"
    | "ai-arch"
  >("generator");

  // Input State
  const [candidateName, setCandidateName] = useState("Ahmad Rashid Mohammadi");
  const [candidateTitle, setCandidateTitle] = useState("Senior Cloud Systems Architect");
  const [jobTitle, setJobTitle] = useState("Lead Software & Systems Architect");
  const [companyName, setCompanyName] = useState("UNHCR & International NGO Partners");
  const [selectedStyle, setSelectedStyle] = useState<CoverLetterStyle>("UN_NGO_HUMANITARIAN");
  const [selectedLang, setSelectedLang] = useState<"en" | "fa" | "ps" | "ar">("en");
  const [candidateExperience, setCandidateExperience] = useState(
    "6+ years designing microservices, PostgreSQL databases, Docker containerization, and Gemini AI integrations."
  );
  const [keySkills, setKeySkills] = useState(
    "Node.js, TypeScript, PostgreSQL, Microservices, Gemini 2.5 API, Docker, CI/CD"
  );
  const [jobDescriptionInput, setJobDescriptionInput] = useState(
    "UNHCR seeks a Lead Systems Architect to design cloud microservices, optimize database schemas, and integrate AI APIs for humanitarian candidate matching across regional offices."
  );

  // Active Cover Letter Document
  const [activeCoverLetter, setActiveCoverLetter] = useState<CoverLetterDocument>({
    id: "cvl_master_1",
    candidateName: "Ahmad Rashid Mohammadi",
    candidateTitle: "Senior Cloud Systems Architect",
    jobTitle: "Lead Software & Systems Architect",
    companyName: "UNHCR & International NGO Partners",
    style: "UN_NGO_HUMANITARIAN",
    language: "en",
    contentSections: {
      opening:
        "Dear Hiring Committee at UNHCR,\n\nI am writing to express my enthusiastic application for the Lead Software & Systems Architect position. With over 6 years of expertise architecting high-availability cloud microservices, resilient PostgreSQL databases, and AI recruitment pipelines, I am eager to dedicate my technical experience to your mission.",
      motivation:
        "Having closely monitored UNHCR's recent digital transformation and aid logistics modernization in South and Central Asia, I deeply align with your organizational commitment to technical transparency, operational reliability, and inclusive access.",
      experienceMatch:
        "In my recent capacity as Lead Systems Architect at Karyab Tech Solutions, I engineered high-throughput backend services handling over 1,000,000 daily match queries with sub-120ms latency. My proficiency in Node.js, TypeScript, PostgreSQL, and Gemini API integrations directly mirrors your position requirements.",
      achievements:
        "Additionally, I spearheaded zero-downtime CI/CD container deployments on Docker and refactored core database queries resulting in a 45% boost in system performance across regional deployments.",
      closing:
        "I welcome the opportunity to discuss how my technical architecture background and commitment to humanitarian impact can add immediate value to UNHCR.\n\nSincerely,\nAhmad Rashid Mohammadi"
    },
    fullText:
      "Dear Hiring Committee at UNHCR,\n\nI am writing to express my enthusiastic application for the Lead Software & Systems Architect position. With over 6 years of expertise architecting high-availability cloud microservices, resilient PostgreSQL databases, and AI recruitment pipelines, I am eager to dedicate my technical experience to your mission.\n\nHaving closely monitored UNHCR's recent digital transformation and aid logistics modernization in South and Central Asia, I deeply align with your organizational commitment to technical transparency, operational reliability, and inclusive access.\n\nIn my recent capacity as Lead Systems Architect at Karyab Tech Solutions, I engineered high-throughput backend services handling over 1,000,000 daily match queries with sub-120ms latency. My proficiency in Node.js, TypeScript, PostgreSQL, and Gemini API integrations directly mirrors your position requirements.\n\nAdditionally, I spearheaded zero-downtime CI/CD container deployments on Docker and refactored core database queries resulting in a 45% boost in system performance across regional deployments.\n\nI welcome the opportunity to discuss how my technical architecture background and commitment to humanitarian impact can add immediate value to UNHCR.\n\nSincerely,\nAhmad Rashid Mohammadi",
    applicationScore: 96,
    matchScore: 98,
    strengths: [
      "Direct alignment with organizational mission and core values.",
      "Quantified metric achievements (1M+ queries, 120ms latency, 45% boost).",
      "Tailored tone adhering strictly to UN / NGO recruitment guidelines."
    ],
    improvementSuggestions: [
      "Optionally mention exact project budget or cross-functional team size."
    ],
    createdAt: "2026-07-21"
  });

  // Job Analysis State
  const [jobAnalysis, setJobAnalysis] = useState<JobAnalysisResult | null>({
    jobTitle: "Lead Software & Systems Architect",
    companyName: "UNHCR & International NGO Partners",
    experienceLevel: "Senior Level (5+ Years)",
    requiredSkills: [
      "Node.js & Express",
      "TypeScript & React",
      "PostgreSQL Optimization",
      "Microservices Architecture",
      "Docker & Kubernetes"
    ],
    preferredSkills: [
      "Gemini AI / LLM API Integration",
      "Redis Caching Strategy",
      "UN & NGO Logistics Software"
    ],
    keyResponsibilities: [
      "Architect microservices handling high-concurrency candidate queries.",
      "Integrate Gemini LLM for automated vector matching.",
      "Maintain 99.9% uptime across regional database deployments."
    ],
    extractedKeywords: [
      "Microservices", "Gemini AI", "PostgreSQL", "Docker", "TypeScript", "High Availability"
    ],
    companyValues: ["Humanitarian Impact", "Technical Excellence", "Transparency", "Inclusivity"]
  });

  // Company Intelligence State
  const [companyIntel, setCompanyIntel] = useState<CompanyIntelligenceResult | null>({
    companyName: "UNHCR Kabul Mission",
    industry: "Humanitarian Aid & International NGO",
    missionStatement: "Protecting refugees and displaced populations while delivering transparent, tech-driven support logistics.",
    corporateCulture: "Collaborative, mission-focused, accountable, and culturally sensitive.",
    coreValues: ["Humanitarian Integrity", "Diversity & Inclusion", "Innovation in Crisis", "Accountability"],
    keyProductsServices: ["Refugee Registration Portals", "Logistics Aid Distribution", "Employment Matching"],
    recentActivities: [
      "Expanded regional candidate portal for NGO employment.",
      "Implemented AI-driven supply line tracking across 34 provinces."
    ]
  });

  // Generated Email State
  const [activeEmail, setActiveEmail] = useState<ApplicationMessageDocument>({
    id: "msg_1",
    emailType: "INITIAL_APPLICATION",
    subject: "Job Application: Lead Systems Architect - Ahmad Rashid Mohammadi",
    bodyText: "Dear Hiring Manager at UNHCR,\n\nPlease find attached my tailored cover letter and resume for the Lead Software & Systems Architect position.\n\nI look forward to discussing how my technical background in cloud microservices and AI integrations can support your mission.\n\nBest regards,\nAhmad Rashid Mohammadi",
    recipientName: "UNHCR Recruitment Board",
    jobTitle: "Lead Software & Systems Architect",
    companyName: "UNHCR",
    createdAt: "2026-07-21"
  });

  // Rewriter State
  const [inputTextToImprove, setInputTextToImprove] = useState(
    "I think I am suitable for this role because I know Node.js and PostgreSQL."
  );
  const [improvedResult, setImprovedResult] = useState<string>("");

  // Application Tracker State
  const [applications, setApplications] = useState<ApplicationTrackerItem[]>([
    {
      id: "app_1",
      jobTitle: "Lead Systems Architect",
      companyName: "UNHCR Kabul Mission",
      coverLetterTitle: "UN NGO Cover Letter v1",
      resumeVersionTitle: "UN NGO Specialist Resume",
      appliedDate: "2026-07-21",
      status: "UNDER_REVIEW",
      notes: "First round HR screening completed."
    },
    {
      id: "app_2",
      jobTitle: "Senior Microservices Architect",
      companyName: "Karyab Tech Solutions",
      coverLetterTitle: "Commercial Tech Cover Letter",
      resumeVersionTitle: "Full Stack Architect Resume",
      appliedDate: "2026-07-15",
      status: "INTERVIEW",
      notes: "Technical architecture interview scheduled for tomorrow."
    }
  ]);

  // Loading States
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzingJob, setIsAnalyzingJob] = useState(false);
  const [isAnalyzingCompany, setIsAnalyzingCompany] = useState(false);
  const [isImprovingText, setIsImprovingText] = useState(false);
  const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);
  const [copied, setCopied] = useState(false);

  // Handlers
  const handleGenerateCoverLetter = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateName,
          candidateTitle,
          jobTitle,
          companyName,
          style: selectedStyle,
          language: selectedLang,
          candidateExperience,
          keySkills
        })
      });
      const data = await res.json();
      setActiveCoverLetter(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRunJobAnalysis = async () => {
    setIsAnalyzingJob(true);
    try {
      const res = await fetch("/api/ai/analyze-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle,
          companyName,
          jobDescription: jobDescriptionInput
        })
      });
      const data = await res.json();
      setJobAnalysis(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingJob(false);
    }
  };

  const handleRunCompanyAnalysis = async () => {
    setIsAnalyzingCompany(true);
    try {
      const res = await fetch("/api/ai/analyze-company", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          industry: "Humanitarian Aid / Tech"
        })
      });
      const data = await res.json();
      setCompanyIntel(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingCompany(false);
    }
  };

  const handleImproveWriting = async (objective: string) => {
    setIsImprovingText(true);
    try {
      const res = await fetch("/api/ai/improve-writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputTextToImprove,
          objective
        })
      });
      const data = await res.json();
      setImprovedResult(data.improvedText || "");
    } catch (err) {
      console.error(err);
    } finally {
      setIsImprovingText(false);
    }
  };

  const handleGenerateEmail = async (type: string) => {
    setIsGeneratingEmail(true);
    try {
      const res = await fetch("/api/ai/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          emailType: type,
          recipientName: `${companyName} Hiring Team`,
          jobTitle,
          companyName,
          candidateName
        })
      });
      const data = await res.json();
      setActiveEmail(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingEmail(false);
    }
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner Header */}
      <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 text-xs font-mono font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-300 animate-spin" /> PART 6: COVER LETTER & APPLICATION INTELLIGENCE
              </span>
              <span className="text-xs font-mono text-slate-400">• Application Score: {activeCoverLetter.applicationScore}/100</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
              AI Cover Letter & Job Application Intelligence Assistant
            </h1>
            <p className="text-xs lg:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Synthesize high-impact, personalized cover letters, analyze employer culture, draft professional application emails, and manage active job submissions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleCopyText(activeCoverLetter.fullText)}
              className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 flex items-center gap-2 transition-all"
            >
              <Copy className="w-4 h-4 text-emerald-400" />
              <span>{copied ? "Copied!" : "Copy Letter"}</span>
            </button>

            <button
              onClick={handleGenerateCoverLetter}
              disabled={isGenerating}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-90 text-white font-bold text-xs shadow-xl shadow-indigo-950/50 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <Zap className="w-4 h-4 text-emerald-300" />
              <span>{isGenerating ? "Synthesizing Letter..." : "Generate AI Cover Letter"}</span>
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab("generator")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "generator" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" /> 1. Letter Generator & Live Sheet
          </button>

          <button
            onClick={() => setActiveTab("job-analysis")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "job-analysis" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Search className="w-3.5 h-3.5" /> 2. Job Analysis Engine
          </button>

          <button
            onClick={() => setActiveTab("company-intel")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "company-intel" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" /> 3. Company Intelligence
          </button>

          <button
            onClick={() => setActiveTab("styles")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "styles" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> 4. Writing Styles ({selectedStyle})
          </button>

          <button
            onClick={() => setActiveTab("emails")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "emails" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Mail className="w-3.5 h-3.5" /> 5. Application Email Generator
          </button>

          <button
            onClick={() => setActiveTab("rewriter")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "rewriter" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" /> 6. AI Writing Assistant
          </button>

          <button
            onClick={() => setActiveTab("tracker")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "tracker" ? "bg-slate-800 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" /> 7. Application Tracker ({applications.length})
          </button>

          <button
            onClick={() => setActiveTab("db-schema")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "db-schema" ? "bg-rose-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Database className="w-3.5 h-3.5" /> 8. PostgreSQL DDL Schema
          </button>

          <button
            onClick={() => setActiveTab("ai-arch")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "ai-arch" ? "bg-purple-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" /> 9. AI Pipeline Architecture
          </button>
        </div>
      </div>

      {/* SECTION 1: COVER LETTER GENERATOR & LIVE SHEET */}
      {activeTab === "generator" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          {/* Left Inputs */}
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4 text-xs">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <Edit3 className="w-4 h-4 text-indigo-400" /> Cover Letter Input Parameters
            </h3>

            <div>
              <label className="text-slate-400 block mb-1 font-mono">Candidate Name</label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Target Job Title</label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Company / NGO</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Style</label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value as CoverLetterStyle)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 font-mono"
                >
                  <option value="PROFESSIONAL">Professional</option>
                  <option value="ACADEMIC">Academic</option>
                  <option value="UN_NGO_HUMANITARIAN">UN / NGO Humanitarian</option>
                  <option value="EXECUTIVE">Executive</option>
                  <option value="CREATIVE">Creative</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Language</label>
                <select
                  value={selectedLang}
                  onChange={(e) => setSelectedLang(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500 font-mono"
                >
                  <option value="en">English</option>
                  <option value="fa">Dari / Persian (دری)</option>
                  <option value="ps">Pashto (پښتو)</option>
                  <option value="ar">Arabic (العربية)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-mono">Key Skills & Stack Highlights</label>
              <input
                type="text"
                value={keySkills}
                onChange={(e) => setKeySkills(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-mono">Candidate Experience Summary</label>
              <textarea
                rows={3}
                value={candidateExperience}
                onChange={(e) => setCandidateExperience(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed"
              ></textarea>
            </div>

            <button
              onClick={handleGenerateCoverLetter}
              disabled={isGenerating}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-emerald-300" />
              <span>{isGenerating ? "Gemini Synthesizing..." : "Generate Custom Cover Letter"}</span>
            </button>
          </div>

          {/* Right Live Preview Sheet */}
          <div className="lg:col-span-7 bg-slate-950 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-indigo-400" /> GENERATED COVER LETTER SHEET ({selectedStyle})
              </span>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-800">
                Application Match: {activeCoverLetter.applicationScore}%
              </span>
            </div>

            {/* Document Render Sheet */}
            <div
              className={`p-8 bg-white text-slate-900 rounded-2xl shadow-2xl space-y-4 font-sans text-xs leading-relaxed max-w-2xl mx-auto border border-slate-200 ${
                activeCoverLetter.language === "fa" ||
                activeCoverLetter.language === "ps" ||
                activeCoverLetter.language === "ar"
                  ? "dir-rtl text-right"
                  : ""
              }`}
            >
              <div className="border-b border-slate-300 pb-3 space-y-0.5 font-mono text-[11px]">
                <p className="font-bold text-slate-900">{activeCoverLetter.candidateName}</p>
                <p className="text-slate-600">{activeCoverLetter.candidateTitle}</p>
                <p className="text-slate-500">Date: July 21, 2026</p>
              </div>

              <div className="space-y-3 whitespace-pre-line text-slate-800">
                <div className="p-2.5 bg-slate-50 rounded-lg border-l-2 border-indigo-500">
                  <span className="text-[10px] font-mono uppercase text-indigo-600 font-bold block mb-0.5">
                    Opening & Position Statement
                  </span>
                  {activeCoverLetter.contentSections.opening}
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border-l-2 border-purple-500">
                  <span className="text-[10px] font-mono uppercase text-purple-600 font-bold block mb-0.5">
                    Organizational Motivation
                  </span>
                  {activeCoverLetter.contentSections.motivation}
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border-l-2 border-emerald-500">
                  <span className="text-[10px] font-mono uppercase text-emerald-600 font-bold block mb-0.5">
                    Experience & Skill Alignment
                  </span>
                  {activeCoverLetter.contentSections.experienceMatch}
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border-l-2 border-amber-500">
                  <span className="text-[10px] font-mono uppercase text-amber-600 font-bold block mb-0.5">
                    Quantified Achievements
                  </span>
                  {activeCoverLetter.contentSections.achievements}
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border-l-2 border-slate-500">
                  <span className="text-[10px] font-mono uppercase text-slate-600 font-bold block mb-0.5">
                    Professional Closing & Call To Action
                  </span>
                  {activeCoverLetter.contentSections.closing}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: JOB DESCRIPTION ANALYSIS ENGINE */}
      {activeTab === "job-analysis" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
                NLP VACANCY PARSER
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Job Requirement & Skill Extractor</h3>
            </div>

            <button
              onClick={handleRunJobAnalysis}
              disabled={isAnalyzingJob}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>{isAnalyzingJob ? "Parsing Job Posting..." : "Analyze Job Posting"}</span>
            </button>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1 font-mono">Job Description Text</label>
            <textarea
              rows={4}
              value={jobDescriptionInput}
              onChange={(e) => setJobDescriptionInput(e.target.value)}
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-200 font-mono leading-relaxed"
            ></textarea>
          </div>

          {jobAnalysis && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-mono text-emerald-400 font-bold uppercase">
                  Required Core Technical Skills ({jobAnalysis.requiredSkills.length})
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {jobAnalysis.requiredSkills.map((sk, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-800 text-xs font-mono text-emerald-300">
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-mono text-purple-400 font-bold uppercase">
                  Preferred / Nice-To-Have Skills ({jobAnalysis.preferredSkills.length})
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {jobAnalysis.preferredSkills.map((sk, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-purple-950 border border-purple-800 text-xs font-mono text-purple-300">
                      + {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: COMPANY INTELLIGENCE */}
      {activeTab === "company-intel" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
                ORGANIZATIONAL PROFILER
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Company Mission & Culture Research</h3>
            </div>

            <button
              onClick={handleRunCompanyAnalysis}
              disabled={isAnalyzingCompany}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
            >
              <Building2 className="w-4 h-4 text-emerald-300" />
              <span>{isAnalyzingCompany ? "Researching..." : "Analyze Employer Profile"}</span>
            </button>
          </div>

          {companyIntel && (
            <div className="space-y-4">
              <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-indigo-400" /> {companyIntel.companyName} — {companyIntel.industry}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  "{companyIntel.missionStatement}"
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <span className="text-indigo-400 font-mono font-bold block">Core Values</span>
                  <div className="flex flex-wrap gap-1.5">
                    {companyIntel.coreValues.map((v, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded font-mono">
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
                  <span className="text-emerald-400 font-mono font-bold block">Recent Key Activities</span>
                  <ul className="text-slate-300 space-y-1">
                    {companyIntel.recentActivities.map((act, i) => (
                      <li key={i}>• {act}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: WRITING STYLES */}
      {activeTab === "styles" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
              TONE & FORMAT PRESETS
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Targeted Cover Letter Writing Styles</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                id: "PROFESSIONAL",
                title: "Professional Style",
                desc: "Standard commercial corporate tone suitable for software houses, banks, and enterprise employers."
              },
              {
                id: "ACADEMIC",
                title: "Academic Style",
                desc: "Formal, scholarly phrasing focusing on research methodology, publications, teaching, and university grants."
              },
              {
                id: "UN_NGO_HUMANITARIAN",
                title: "UN / NGO Humanitarian Style",
                desc: "Mission-oriented tone emphasizing field adaptability, humanitarian integrity, ethics, and community impact."
              },
              {
                id: "EXECUTIVE",
                title: "Executive Style",
                desc: "High-level strategic tone focusing on P&L growth, cross-functional leadership, and organizational scaling."
              },
              {
                id: "CREATIVE",
                title: "Creative Style",
                desc: "Engaging story-driven narrative highlighting design innovation, problem solving, and unique perspectives."
              }
            ].map((st) => (
              <div
                key={st.id}
                onClick={() => {
                  setSelectedStyle(st.id as CoverLetterStyle);
                  setActiveCoverLetter({ ...activeCoverLetter, style: st.id as CoverLetterStyle });
                }}
                className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                  selectedStyle === st.id
                    ? "bg-slate-950 border-indigo-500 shadow-xl scale-[1.02]"
                    : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <h4 className="text-base font-bold text-white mb-2">{st.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 5: APPLICATION EMAIL GENERATOR */}
      {activeTab === "emails" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
              CANDIDATE COMMUNICATIONS ASSISTANT
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Generate Professional Job Application Emails</h3>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            {[
              { id: "INITIAL_APPLICATION", label: "Initial Application Email" },
              { id: "FOLLOW_UP", label: "Application Follow-Up Email" },
              { id: "THANK_YOU_INTERVIEW", label: "Post-Interview Thank You" },
              { id: "CONFIRMATION", label: "Interview Confirmation" }
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => handleGenerateEmail(btn.id)}
                disabled={isGeneratingEmail}
                className="px-4 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 hover:text-white transition-all"
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-slate-400">Subject: <span className="text-white font-bold">{activeEmail.subject}</span></span>
              <button
                onClick={() => handleCopyText(`${activeEmail.subject}\n\n${activeEmail.bodyText}`)}
                className="text-emerald-400 hover:text-emerald-300 text-[11px]"
              >
                Copy Subject & Body
              </button>
            </div>
            <div className="whitespace-pre-line text-slate-300 leading-relaxed pt-2">
              {activeEmail.bodyText}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 6: AI WRITING ASSISTANT */}
      {activeTab === "rewriter" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              REAL-TIME PARAGRAPH REWRITER
            </span>
            <h3 className="text-xl font-bold text-white mt-2">AI Paragraph Polisher & Tone Booster</h3>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1 font-mono">Original Paragraph Text</label>
            <textarea
              rows={3}
              value={inputTextToImprove}
              onChange={(e) => setInputTextToImprove(e.target.value)}
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white font-mono"
            ></textarea>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <button
              onClick={() => handleImproveWriting("MORE_CONFIDENT")}
              disabled={isImprovingText}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl"
            >
              Increase Confidence
            </button>
            <button
              onClick={() => handleImproveWriting("EXPAND_ACHIEVEMENTS")}
              disabled={isImprovingText}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl"
            >
              Expand Achievements
            </button>
            <button
              onClick={() => handleImproveWriting("SHORTEN")}
              disabled={isImprovingText}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl"
            >
              Make Concise
            </button>
          </div>

          {improvedResult && (
            <div className="p-5 bg-slate-950 rounded-2xl border border-emerald-800/60 space-y-2">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold block">Improved Gemini Output</span>
              <p className="text-xs text-emerald-200 leading-relaxed font-mono">{improvedResult}</p>
            </div>
          )}
        </div>
      )}

      {/* SECTION 7: APPLICATION TRACKER */}
      {activeTab === "tracker" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                ACTIVE PIPELINE TRACKER
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Submitted Candidate Applications</h3>
            </div>

            <button
              onClick={() => {
                const newItem: ApplicationTrackerItem = {
                  id: `app_${Date.now()}`,
                  jobTitle,
                  companyName,
                  coverLetterTitle: `${selectedStyle} Cover Letter`,
                  resumeVersionTitle: "Primary Software Architect Resume",
                  appliedDate: "2026-07-21",
                  status: "APPLIED"
                };
                setApplications([newItem, ...applications]);
              }}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl"
            >
              + Log Active Application
            </button>
          </div>

          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <h4 className="font-bold text-white text-sm">{app.jobTitle}</h4>
                  <span className="text-slate-400 font-mono">{app.companyName} • Applied: {app.appliedDate}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold ${
                      app.status === "INTERVIEW"
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                        : app.status === "UNDER_REVIEW"
                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                        : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/40"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 8: POSTGRESQL DATABASE SCHEMA */}
      {activeTab === "db-schema" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-4 animate-fadeIn">
          <span className="text-xs font-mono text-rose-400 bg-rose-950 px-2.5 py-1 rounded border border-rose-800">
            PRISMA / POSTGRESQL DDL SCHEMAS
          </span>
          <h3 className="text-xl font-bold text-white">Cover Letter & Application Database Models</h3>

          <pre className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-rose-300 font-mono overflow-x-auto leading-relaxed">
{`-- PostgreSQL Schema for Part 6: Cover Letters & Job Application Intelligence

CREATE TYPE cover_letter_style_enum AS ENUM ('PROFESSIONAL', 'ACADEMIC', 'UN_NGO_HUMANITARIAN', 'EXECUTIVE', 'CREATIVE');
CREATE TYPE application_status_enum AS ENUM ('APPLIED', 'UNDER_REVIEW', 'INTERVIEW', 'ACCEPTED', 'REJECTED');

CREATE TABLE "CoverLetters" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "userId" TEXT NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
    "jobTitle" VARCHAR(255) NOT NULL,
    "companyName" VARCHAR(255) NOT NULL,
    "style" cover_letter_style_enum NOT NULL DEFAULT 'PROFESSIONAL',
    "language" VARCHAR(10) NOT NULL DEFAULT 'en',
    "openingSection" TEXT NOT NULL,
    "motivationSection" TEXT NOT NULL,
    "experienceMatchSection" TEXT NOT NULL,
    "achievementsSection" TEXT NOT NULL,
    "closingSection" TEXT NOT NULL,
    "fullText" TEXT NOT NULL,
    "applicationScore" INT NOT NULL DEFAULT 85,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "JobAnalyses" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "jobTitle" VARCHAR(255) NOT NULL,
    "companyName" VARCHAR(255) NOT NULL,
    "requiredSkills" TEXT[] DEFAULT '{}',
    "preferredSkills" TEXT[] DEFAULT '{}',
    "keyResponsibilities" TEXT[] DEFAULT '{}',
    "extractedKeywords" TEXT[] DEFAULT '{}',
    "companyValues" TEXT[] DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "CompanyAnalyses" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "companyName" VARCHAR(255) NOT NULL UNIQUE,
    "industry" VARCHAR(255),
    "missionStatement" TEXT,
    "corporateCulture" TEXT,
    "coreValues" TEXT[] DEFAULT '{}',
    "keyProductsServices" TEXT[] DEFAULT '{}',
    "recentActivities" TEXT[] DEFAULT '{}',
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "ApplicationTracker" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "userId" TEXT NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
    "jobTitle" VARCHAR(255) NOT NULL,
    "companyName" VARCHAR(255) NOT NULL,
    "coverLetterId" TEXT REFERENCES "CoverLetters"("id") ON DELETE SET NULL,
    "status" application_status_enum NOT NULL DEFAULT 'APPLIED',
    "appliedDate" DATE NOT NULL DEFAULT CURRENT_DATE,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);`}
          </pre>
        </div>
      )}

      {/* SECTION 9: AI ARCHITECTURE */}
      {activeTab === "ai-arch" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2.5 py-1 rounded border border-purple-800">
              AI PIPELINE SPECIFICATION
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Gemini 2.5 NLP Synthesis & Match Pipeline</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-center text-xs font-mono">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-purple-400 block font-bold mb-1">1. Inputs</span>
              <p className="text-slate-400 text-[11px]">Candidate Profile + Vacancy Text + Company Info</p>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-indigo-400 block font-bold mb-1">2. NLP Parser</span>
              <p className="text-slate-400 text-[11px]">Extracts skills, required experience, & keywords</p>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-emerald-400 block font-bold mb-1">3. Gemini 2.5</span>
              <p className="text-slate-400 text-[11px]">Synthesizes 5 structured letter sections</p>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-amber-400 block font-bold mb-1">4. Score Engine</span>
              <p className="text-slate-400 text-[11px]">Evaluates application match score & tone</p>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-pink-400 block font-bold mb-1">5. Application</span>
              <p className="text-slate-400 text-[11px]">Exports PDF/DOCX & logs to tracker</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
