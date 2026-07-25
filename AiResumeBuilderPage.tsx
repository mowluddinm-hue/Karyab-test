import React, { useState } from "react";
import {
  ResumeType,
  ResumeTemplateCategory,
  ResumeDocument,
  AtsAnalysisResult
} from "../../types";
import { Language, TRANSLATIONS } from "../../data/translations";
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
  Sparkle
} from "lucide-react";

interface AiResumeBuilderPageProps {
  language: Language;
}

export const AiResumeBuilderPage: React.FC<AiResumeBuilderPageProps> = ({ language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";

  // Active Main Sub-Tab
  const [activeTab, setActiveTab] = useState<
    | "builder"
    | "templates"
    | "ats-analyzer"
    | "job-tailor"
    | "versions"
    | "multilingual"
    | "pipeline-arch"
    | "db-schema"
  >("builder");

  // Selected Resume Type & Template
  const [selectedResumeType, setSelectedResumeType] = useState<ResumeType>("PROFESSIONAL");
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplateCategory>("MODERN");
  const [selectedColorTheme, setSelectedColorTheme] = useState<"emerald" | "indigo" | "slate" | "amber">("emerald");

  // Target Job Role & Company
  const [targetRole, setTargetRole] = useState("Senior Microservices & Cloud Systems Architect");
  const [targetCompany, setTargetCompany] = useState("UNHCR & International NGO Partners");
  const [targetJobDesc, setTargetJobDesc] = useState(
    "Looking for a Senior Cloud Architect proficient in Node.js, TypeScript, PostgreSQL, Docker, Kubernetes, and AI integration for high-concurrency systems."
  );

  // Active Working Resume Document State
  const [activeResume, setActiveResume] = useState<ResumeDocument>({
    id: "res_master_1",
    title: "Software Engineer & Cloud Architect Resume",
    resumeType: "PROFESSIONAL",
    template: "MODERN",
    language: "en",
    personalInfo: {
      fullName: "Ahmad Rashid Mohammadi",
      professionalTitle: "Senior Microservices & Cloud Systems Architect",
      email: "ahmad.rashid@karyab.ai",
      phone: "+93 70 123 4567",
      location: "Kabul, Afghanistan",
      nationality: "Afghan",
      linkedinUrl: "https://linkedin.com/in/ahmadrashid",
      githubUrl: "https://github.com/ahmadrashid",
      portfolioUrl: "https://karyab.ai/p/ahmadrashid",
      summary:
        "Results-oriented Cloud Systems Architect with over 6 years of hands-on experience designing microservices backends, AI recruitment match engines, and high-throughput PostgreSQL databases. Proven track record in high-concurrency architectures, Docker deployments, and NGO tech modernization."
    },
    experiences: [
      {
        id: "exp_1",
        jobTitle: "Lead Systems Architect",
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
        id: "exp_2",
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
        id: "edu_1",
        degree: "Master of Science in Cybersecurity & Distributed Systems",
        institution: "Kabul University",
        location: "Kabul, Afghanistan",
        startDate: "2022-03",
        endDate: "2024-02",
        gpaOrHonors: "High Distinction (Top 3%)"
      },
      {
        id: "edu_2",
        degree: "Bachelor of Science in Software Engineering",
        institution: "Kabul Polytechnic University",
        location: "Kabul, Afghanistan",
        startDate: "2017-03",
        endDate: "2021-01",
        gpaOrHonors: "Valedictorian First Class Honors"
      }
    ],
    skills: [
      "Node.js & Express",
      "TypeScript / React",
      "PostgreSQL / Prisma DDL",
      "Gemini 2.5 LLM API",
      "Microservices Architecture",
      "Docker & Kubernetes",
      "Redis Vector Cache",
      "OAuth 2.0 Security"
    ],
    certifications: [
      "AWS Certified Solutions Architect - Associate (2024)",
      "Certified Kubernetes Administrator - CNCF (2025)"
    ],
    languages: [
      "English (Fluent Academic)",
      "Dari / Persian (Native)",
      "Pashto (Native)",
      "Arabic (Intermediate)"
    ],
    projects: [
      "Karyab AI Recruitment Microservice - Built scalable ATS matching engine with Gemini API.",
      "NGO Humanitarian Aid Logistics Portal - Offline-first React Native & PostgreSQL app."
    ],
    atsScore: 94,
    createdAt: "2026-01-15",
    updatedAt: "2026-07-21"
  });

  // Saved Resume Versions
  const [savedVersions, setSavedVersions] = useState<ResumeDocument[]>([
    activeResume,
    {
      ...activeResume,
      id: "res_un_2",
      title: "UN & NGO Humanitarian Specialist CV",
      resumeType: "INTERNATIONAL_UN",
      targetCompany: "UNHCR Kabul Mission",
      atsScore: 96,
      updatedAt: "2026-07-10"
    },
    {
      ...activeResume,
      id: "res_acad_3",
      title: "Academic Research & University Lecturer CV",
      resumeType: "ACADEMIC_CV",
      targetCompany: "Kabul Polytechnic University",
      atsScore: 91,
      updatedAt: "2026-06-28"
    }
  ]);

  // ATS Analysis Result State
  const [atsResult, setAtsResult] = useState<AtsAnalysisResult | null>({
    overallScore: 94,
    keywordScore: 95,
    formattingScore: 98,
    experienceImpactScore: 90,
    strengths: [
      "Strong high-impact action verbs (Architected, Spearheaded, Refactored, Integrated).",
      "Quantified metrics present in 100% of experience bullet points (1M+ matches, 120ms latency, 45% speedup).",
      "Clean, standard ATS section headings with zero illegal tables, charts, or images.",
      "Comprehensive technical skill stack matching modern enterprise standards."
    ],
    weaknesses: [
      "Target job mentions 'Terraform' and 'GraphQL', which are absent in skills list."
    ],
    matchedKeywords: [
      "Microservices",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
      "Gemini API",
      "CI/CD"
    ],
    missingKeywords: ["Terraform", "GraphQL Federation", "FinOps Cloud Cost"],
    atsFormattingWarnings: [],
    recommendedActionSteps: [
      "Add 'Terraform & Infrastructure as Code' under technical skills.",
      "Include a bullet point on cloud cost reduction or AWS optimization.",
      "Verify international phone number prefix (+93)."
    ],
    isSimulated: true
  });

  // Loading States
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzingAts, setIsAnalyzingAts] = useState(false);
  const [isTailoring, setIsTailoring] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  // Editor Form Inputs
  const [editSection, setEditSection] = useState<"personal" | "experience" | "education" | "skills">("personal");

  // Handlers
  const handleGenerateAiResume = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateData: activeResume.personalInfo,
          resumeType: selectedResumeType,
          targetRole,
          language: activeResume.language
        })
      });
      const data = await res.json();
      setActiveResume({ ...activeResume, ...data });
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRunAtsAnalysis = async () => {
    setIsAnalyzingAts(true);
    try {
      const res = await fetch("/api/ai/ats-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume: activeResume,
          targetJobDescription: targetJobDesc
        })
      });
      const data = await res.json();
      setAtsResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingAts(false);
    }
  };

  const handleTailorResumeToJob = async () => {
    setIsTailoring(true);
    try {
      const res = await fetch("/api/ai/optimize-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume: activeResume,
          targetCompany,
          targetJobTitle: targetRole,
          targetJobDescription: targetJobDesc
        })
      });
      const data = await res.json();
      if (data.tailoredResume) {
        setActiveResume(data.tailoredResume);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsTailoring(false);
    }
  };

  const handleTranslateResume = async (lang: "en" | "fa" | "ps" | "ar") => {
    setIsTranslating(true);
    try {
      const res = await fetch("/api/ai/translate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume: activeResume,
          targetLanguage: lang
        })
      });
      const data = await res.json();
      if (data.translatedResume) {
        setActiveResume(data.translatedResume);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleFixMissingKeywords = () => {
    if (atsResult?.missingKeywords) {
      const newSkills = Array.from(
        new Set([...activeResume.skills, ...atsResult.missingKeywords])
      );
      setActiveResume({ ...activeResume, skills: newSkills, atsScore: 98 });
      if (atsResult) {
        setAtsResult({
          ...atsResult,
          overallScore: 98,
          keywordScore: 99,
          matchedKeywords: [...atsResult.matchedKeywords, ...atsResult.missingKeywords],
          missingKeywords: []
        });
      }
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner Header */}
      <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300 animate-spin" /> PART 5: GEMINI 2.5 RESUME INTELLIGENCE
              </span>
              <span className="text-xs font-mono text-slate-400">• ATS Compliance Score: {activeResume.atsScore}/100</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
              AI Resume Builder & ATS Optimization Engine
            </h1>
            <p className="text-xs lg:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Generate tailored, ATS-compliant resumes engineered to pass automated screening systems across international tech firms, UN agencies, and regional employers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 flex items-center gap-2 transition-all"
            >
              <Printer className="w-4 h-4 text-emerald-400" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={handleGenerateAiResume}
              disabled={isGenerating}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-indigo-600 to-purple-600 hover:opacity-90 text-white font-bold text-xs shadow-xl shadow-emerald-950/50 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <Zap className="w-4 h-4 text-emerald-300" />
              <span>{isGenerating ? "Gemini Generating..." : "Generate AI Resume"}</span>
            </button>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab("builder")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "builder" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" /> 1. Live Editor & Canvas
          </button>

          <button
            onClick={() => setActiveTab("templates")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "templates" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> 2. Resume Formats & Templates
          </button>

          <button
            onClick={() => setActiveTab("ats-analyzer")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "ats-analyzer" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-300" /> 3. ATS Screening Engine ({activeResume.atsScore}/100)
          </button>

          <button
            onClick={() => setActiveTab("job-tailor")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "job-tailor" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" /> 4. Job-Specific Tailoring
          </button>

          <button
            onClick={() => setActiveTab("multilingual")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "multilingual" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Globe className="w-3.5 h-3.5" /> 5. Multilingual AI Engine
          </button>

          <button
            onClick={() => setActiveTab("versions")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "versions" ? "bg-slate-800 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Copy className="w-3.5 h-3.5" /> 6. Saved Versions ({savedVersions.length})
          </button>

          <button
            onClick={() => setActiveTab("pipeline-arch")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "pipeline-arch" ? "bg-purple-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" /> 7. AI Pipeline Architecture
          </button>

          <button
            onClick={() => setActiveTab("db-schema")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "db-schema" ? "bg-rose-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Database className="w-3.5 h-3.5" /> 8. PostgreSQL DDL Schema
          </button>
        </div>
      </div>

      {/* SECTION 1: LIVE EDITOR & CANVAS */}
      {activeTab === "builder" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          {/* Left Editing Controls */}
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-emerald-400" />
                Resume Content Editor
              </h3>
              <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Auto-Sync
              </div>
            </div>

            {/* Editor Sub-Section Selector */}
            <div className="grid grid-cols-4 gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-semibold">
              <button
                onClick={() => setEditSection("personal")}
                className={`py-1.5 rounded-lg transition-all ${
                  editSection === "personal" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                Personal
              </button>
              <button
                onClick={() => setEditSection("experience")}
                className={`py-1.5 rounded-lg transition-all ${
                  editSection === "experience" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                Experience
              </button>
              <button
                onClick={() => setEditSection("education")}
                className={`py-1.5 rounded-lg transition-all ${
                  editSection === "education" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                Education
              </button>
              <button
                onClick={() => setEditSection("skills")}
                className={`py-1.5 rounded-lg transition-all ${
                  editSection === "skills" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                Skills
              </button>
            </div>

            {/* SECTION: PERSONAL INFO */}
            {editSection === "personal" && (
              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1 font-mono">Full Name</label>
                  <input
                    type="text"
                    value={activeResume.personalInfo.fullName}
                    onChange={(e) =>
                      setActiveResume({
                        ...activeResume,
                        personalInfo: { ...activeResume.personalInfo, fullName: e.target.value }
                      })
                    }
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-mono">Professional Headline</label>
                  <input
                    type="text"
                    value={activeResume.personalInfo.professionalTitle}
                    onChange={(e) =>
                      setActiveResume({
                        ...activeResume,
                        personalInfo: { ...activeResume.personalInfo, professionalTitle: e.target.value }
                      })
                    }
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-slate-400 block mb-1 font-mono">Email Address</label>
                    <input
                      type="email"
                      value={activeResume.personalInfo.email}
                      onChange={(e) =>
                        setActiveResume({
                          ...activeResume,
                          personalInfo: { ...activeResume.personalInfo, email: e.target.value }
                        })
                      }
                      className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1 font-mono">Phone Number</label>
                    <input
                      type="text"
                      value={activeResume.personalInfo.phone}
                      onChange={(e) =>
                        setActiveResume({
                          ...activeResume,
                          personalInfo: { ...activeResume.personalInfo, phone: e.target.value }
                        })
                      }
                      className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1 font-mono">Professional Summary (ATS Optimized)</label>
                  <textarea
                    rows={4}
                    value={activeResume.personalInfo.summary}
                    onChange={(e) =>
                      setActiveResume({
                        ...activeResume,
                        personalInfo: { ...activeResume.personalInfo, summary: e.target.value }
                      })
                    }
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-emerald-500 leading-relaxed"
                  ></textarea>
                </div>
              </div>
            )}

            {/* SECTION: EXPERIENCE */}
            {editSection === "experience" && (
              <div className="space-y-4">
                {activeResume.experiences.map((exp, idx) => (
                  <div key={exp.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-emerald-400 font-bold">Experience #{idx + 1}</span>
                      <button
                        onClick={() => {
                          const updated = activeResume.experiences.filter((e) => e.id !== exp.id);
                          setActiveResume({ ...activeResume, experiences: updated });
                        }}
                        className="text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={exp.jobTitle}
                        onChange={(e) => {
                          const updated = [...activeResume.experiences];
                          updated[idx].jobTitle = e.target.value;
                          setActiveResume({ ...activeResume, experiences: updated });
                        }}
                        placeholder="Job Title"
                        className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-white"
                      />
                      <input
                        type="text"
                        value={exp.companyName}
                        onChange={(e) => {
                          const updated = [...activeResume.experiences];
                          updated[idx].companyName = e.target.value;
                          setActiveResume({ ...activeResume, experiences: updated });
                        }}
                        placeholder="Company Name"
                        className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-white"
                      />
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block mb-1">Key Bullet Achievements</span>
                      {exp.bulletPoints.map((bp, bIdx) => (
                        <input
                          key={bIdx}
                          type="text"
                          value={bp}
                          onChange={(e) => {
                            const updated = [...activeResume.experiences];
                            updated[idx].bulletPoints[bIdx] = e.target.value;
                            setActiveResume({ ...activeResume, experiences: updated });
                          }}
                          className="w-full p-2 mb-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 text-xs"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* SECTION: EDUCATION */}
            {editSection === "education" && (
              <div className="space-y-4">
                {activeResume.education.map((edu, idx) => (
                  <div key={edu.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs">
                    <span className="font-mono text-emerald-400 font-bold block">Degree #{idx + 1}</span>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => {
                        const updated = [...activeResume.education];
                        updated[idx].degree = e.target.value;
                        setActiveResume({ ...activeResume, education: updated });
                      }}
                      className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-white font-bold"
                    />
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => {
                        const updated = [...activeResume.education];
                        updated[idx].institution = e.target.value;
                        setActiveResume({ ...activeResume, education: updated });
                      }}
                      className="w-full p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-300"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* SECTION: SKILLS */}
            {editSection === "skills" && (
              <div className="space-y-3">
                <span className="text-xs text-slate-400 font-mono block">Technical Skills List</span>
                <div className="flex flex-wrap gap-1.5">
                  {activeResume.skills.map((sk, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 flex items-center gap-1"
                    >
                      {sk}
                      <button
                        onClick={() => {
                          const updated = activeResume.skills.filter((_, i) => i !== idx);
                          setActiveResume({ ...activeResume, skills: updated });
                        }}
                        className="text-slate-500 hover:text-rose-400 ml-1"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    id="newSkillInput"
                    placeholder="Add new skill..."
                    className="flex-1 p-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                  />
                  <button
                    onClick={() => {
                      const input = document.getElementById("newSkillInput") as HTMLInputElement;
                      if (input && input.value.trim()) {
                        setActiveResume({
                          ...activeResume,
                          skills: [...activeResume.skills, input.value.trim()]
                        });
                        input.value = "";
                      }
                    }}
                    className="px-3 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl"
                  >
                    Add
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Live Resume Render Preview Sheet */}
          <div className="lg:col-span-7 bg-slate-950 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-emerald-400" /> LIVE ATS PREVIEW SHEET ({selectedTemplate} FORMAT)
              </span>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-800">
                100% Workday / Greenhouse Compatible
              </span>
            </div>

            {/* Rendered Resume Document Component */}
            <div
              className={`p-8 bg-white text-slate-900 rounded-2xl shadow-2xl space-y-6 font-sans text-xs leading-relaxed max-w-2xl mx-auto border border-slate-200 ${
                activeResume.language === "fa" || activeResume.language === "ps" || activeResume.language === "ar"
                  ? "dir-rtl text-right"
                  : ""
              }`}
            >
              {/* Header */}
              <div className="border-b-2 border-slate-900 pb-4 space-y-1">
                <h1 className="text-2xl font-extrabold uppercase tracking-tight text-slate-900">
                  {activeResume.personalInfo.fullName}
                </h1>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide">
                  {activeResume.personalInfo.professionalTitle}
                </p>
                <div className="text-[11px] text-slate-600 flex flex-wrap gap-2 pt-1 font-mono">
                  <span>{activeResume.personalInfo.location}</span>
                  <span>• {activeResume.personalInfo.phone}</span>
                  <span>• {activeResume.personalInfo.email}</span>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-1">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 font-mono">
                  Professional Executive Summary
                </h2>
                <p className="text-slate-700 leading-relaxed pt-1">
                  {activeResume.personalInfo.summary}
                </p>
              </div>

              {/* Work Experience */}
              <div className="space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 font-mono">
                  Professional Work Experience
                </h2>
                {activeResume.experiences.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-900">{exp.jobTitle} — {exp.companyName}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{exp.startDate} – {exp.endDate}</span>
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-700 pl-1">
                      {exp.bulletPoints.map((bp, i) => (
                        <li key={i}>{bp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="space-y-1">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 font-mono">
                  Technical Core Competencies
                </h2>
                <p className="text-slate-800 font-medium pt-1">
                  {activeResume.skills.join(" • ")}
                </p>
              </div>

              {/* Education */}
              <div className="space-y-2">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 font-mono">
                  Academic Qualifications
                </h2>
                {activeResume.education.map((edu) => (
                  <div key={edu.id} className="flex justify-between items-baseline text-slate-800">
                    <div>
                      <span className="font-bold">{edu.degree}</span>
                      <span className="text-slate-600"> — {edu.institution}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">{edu.startDate} – {edu.endDate}</span>
                  </div>
                ))}
              </div>

              {/* Certifications & Languages */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                <div>
                  <h3 className="text-[11px] font-bold uppercase font-mono text-slate-900">Certifications</h3>
                  <ul className="text-[11px] text-slate-700 space-y-0.5 pt-0.5">
                    {activeResume.certifications.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[11px] font-bold uppercase font-mono text-slate-900">Languages</h3>
                  <ul className="text-[11px] text-slate-700 space-y-0.5 pt-0.5">
                    {activeResume.languages.map((l, i) => (
                      <li key={i}>• {l}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: RESUME FORMATS & TEMPLATES */}
      {activeTab === "templates" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              FORMAT CATEGORY SELECTOR
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Targeted Resume Styles & Standards</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                id: "PROFESSIONAL",
                title: "Professional Resume",
                desc: "Optimized for Engineers, Project Managers, and IT Specialists across commercial software companies.",
                badge: "Most Popular"
              },
              {
                id: "ACADEMIC_CV",
                title: "Academic CV",
                desc: "Multi-page structure highlighting research publications, teaching positions, thesis defense, and university honors.",
                badge: "Universities & Research"
              },
              {
                id: "TECHNICAL",
                title: "Technical Resume",
                desc: "Emphasizes code repositories, technical architecture stacks, microservices, and system scalability metrics.",
                badge: "Developers & DevOps"
              },
              {
                id: "EXECUTIVE",
                title: "Executive Resume",
                desc: "Tailored for CTOs, VPs, and Directors with emphasis on P&L leadership, team scaling, and revenue impact.",
                badge: "Leadership & C-Suite"
              },
              {
                id: "INTERNATIONAL_UN",
                title: "International / UN / NGO CV",
                desc: "Formatted strictly to P1-P5 UN, UNDP, UNHCR, and international development agency guidelines.",
                badge: "UN & Global NGOs"
              }
            ].map((type) => (
              <div
                key={type.id}
                onClick={() => {
                  setSelectedResumeType(type.id as ResumeType);
                  setActiveResume({ ...activeResume, resumeType: type.id as ResumeType });
                }}
                className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                  selectedResumeType === type.id
                    ? "bg-slate-950 border-emerald-500 shadow-xl shadow-emerald-950/50 scale-[1.02]"
                    : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-base font-bold text-white">{type.title}</h4>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono">
                    {type.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: ATS SCREENING ENGINE */}
      {activeTab === "ats-analyzer" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
                AUTOMATED ATS AUDIT & MATCH ENGINE
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Resume ATS Score Breakdown</h3>
            </div>

            <button
              onClick={handleRunAtsAnalysis}
              disabled={isAnalyzingAts}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-950/50 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>{isAnalyzingAts ? "Re-Analyzing..." : "Re-Run ATS Audit"}</span>
            </button>
          </div>

          {atsResult && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs font-mono text-slate-400 block">Overall ATS Score</span>
                  <span className="text-3xl font-extrabold font-mono text-emerald-400 mt-1 block">
                    {atsResult.overallScore} / 100
                  </span>
                </div>

                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs font-mono text-slate-400 block">Keyword Match</span>
                  <span className="text-3xl font-extrabold font-mono text-indigo-400 mt-1 block">
                    {atsResult.keywordScore}%
                  </span>
                </div>

                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs font-mono text-slate-400 block">Formatting Safety</span>
                  <span className="text-3xl font-extrabold font-mono text-purple-400 mt-1 block">
                    {atsResult.formattingScore}%
                  </span>
                </div>

                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs font-mono text-slate-400 block">Impact & Action Verbs</span>
                  <span className="text-3xl font-extrabold font-mono text-emerald-400 mt-1 block">
                    {atsResult.experienceImpactScore}%
                  </span>
                </div>
              </div>

              {/* Matched vs Missing Keywords */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <h4 className="text-xs font-mono text-emerald-400 font-bold uppercase">
                    Matched Job Keywords ({atsResult.matchedKeywords.length})
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {atsResult.matchedKeywords.map((kw, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-800 text-xs font-mono text-emerald-300 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-400" /> {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono text-rose-400 font-bold uppercase">
                      Missing Keywords ({atsResult.missingKeywords.length})
                    </h4>
                    {atsResult.missingKeywords.length > 0 && (
                      <button
                        onClick={handleFixMissingKeywords}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold rounded-lg"
                      >
                        Auto-Add to Skills
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {atsResult.missingKeywords.length > 0 ? (
                      atsResult.missingKeywords.map((kw, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-rose-950 border border-rose-800 text-xs font-mono text-rose-300">
                          + {kw}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-emerald-400 font-mono">Zero missing keywords! Fully optimized.</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: JOB-SPECIFIC TAILORING */}
      {activeTab === "job-tailor" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
              VACANCY RE-WEIGHTING & ALIGNMENT
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Tailor Resume for Specific Employer</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1 font-mono">Target Company Name</label>
              <input
                type="text"
                value={targetCompany}
                onChange={(e) => setTargetCompany(e.target.value)}
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1 font-mono">Target Job Title</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1 font-mono">Paste Job Vacancy Description</label>
            <textarea
              rows={5}
              value={targetJobDesc}
              onChange={(e) => setTargetJobDesc(e.target.value)}
              className="w-full p-3.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-200 font-mono leading-relaxed focus:outline-none focus:border-indigo-500"
            ></textarea>
          </div>

          <button
            onClick={handleTailorResumeToJob}
            disabled={isTailoring}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-xl flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>{isTailoring ? "Tailoring with Gemini..." : "Execute AI Job Tailoring"}</span>
          </button>
        </div>
      )}

      {/* SECTION 5: MULTILINGUAL AI ENGINE */}
      {activeTab === "multilingual" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
              GLOBAL & REGIONAL LOCALIZATION
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Translate Resume to Local & International Languages</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {[
              { code: "en", label: "English", desc: "International Tech & Global Remote" },
              { code: "fa", label: "Dari / Persian (دری)", desc: "National Govt & Regional NGOs" },
              { code: "ps", label: "Pashto (پښتو)", desc: "Provinces & National Partners" },
              { code: "ar", label: "Arabic (العربية)", desc: "Gulf / GCC & Middle East Roles" }
            ].map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleTranslateResume(lang.code as any)}
                disabled={isTranslating}
                className="p-5 bg-slate-950 hover:bg-slate-800 rounded-2xl border border-slate-800 text-left space-y-2 transition-all disabled:opacity-50"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-white text-base">{lang.label}</span>
                  <Globe className="w-4 h-4 text-indigo-400" />
                </div>
                <p className="text-[11px] text-slate-400">{lang.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 6: SAVED VERSIONS */}
      {activeTab === "versions" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                MULTI-VERSION MANAGEMENT
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Stored Candidate Resumes</h3>
            </div>

            <button
              onClick={() => {
                const newDoc: ResumeDocument = {
                  ...activeResume,
                  id: `res_${Date.now()}`,
                  title: `Custom Tailored Draft ${savedVersions.length + 1}`,
                  createdAt: "2026-07-21"
                };
                setSavedVersions([...savedVersions, newDoc]);
              }}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Duplicate Version
            </button>
          </div>

          <div className="space-y-3">
            {savedVersions.map((v) => (
              <div key={v.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <h4 className="text-sm font-bold text-white">{v.title}</h4>
                  <span className="text-slate-400 font-mono text-[11px]">
                    Type: {v.resumeType} • Updated: {v.updatedAt}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-emerald-400 font-bold bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                    ATS {v.atsScore}/100
                  </span>
                  <button
                    onClick={() => setActiveResume(v)}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold"
                  >
                    Load Editor
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 7: AI PIPELINE ARCHITECTURE */}
      {activeTab === "pipeline-arch" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2.5 py-1 rounded border border-purple-800">
              GEMINI 2.5 FLASH PROMPT PIPELINE
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Resume Intelligence Flow Diagram</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-3 text-center text-xs font-mono">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-emerald-400 block font-bold">1. Input Data</span>
              <span className="text-slate-400 text-[10px]">Candidate JSON & Career Goal</span>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-indigo-400 block font-bold">2. Profile Analysis</span>
              <span className="text-slate-400 text-[10px]">Quantified Metric Extractor</span>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-purple-400 block font-bold">3. Job Analysis</span>
              <span className="text-slate-400 text-[10px]">Vacancy N-Gram Matcher</span>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-emerald-400 block font-bold">4. AI Generation</span>
              <span className="text-slate-400 text-[10px]">Gemini 2.5 Flash Model</span>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-indigo-400 block font-bold">5. ATS Optimization</span>
              <span className="text-slate-400 text-[10px]">Workday Parser Validator</span>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-emerald-400 block font-bold">6. Export PDF</span>
              <span className="text-slate-400 text-[10px]">Standard Document Output</span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 8: DATABASE DDL SCHEMA */}
      {activeTab === "db-schema" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-rose-400 bg-rose-950 px-2.5 py-1 rounded border border-rose-800">
              POSTGRESQL + PRISMA ORM DDL SCHEMA
            </span>
            <h3 className="text-xl font-bold text-white mt-2">AI Resume Builder Database Architecture</h3>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
            <pre>
{`// schema.prisma - AI Resume Subsystem Architecture

model Resume {
  id                    String            @id @default(uuid())
  userId                String
  title                 String
  resumeType            ResumeType        @default(PROFESSIONAL)
  template              ResumeTemplate    @default(MODERN)
  language              String            @default("en")
  atsScore              Int               @default(85)
  targetJobTitle        String?
  targetCompany         String?
  targetJobDescription  String?           @db.Text
  createdAt             DateTime          @default(now())
  updatedAt             DateTime          @updatedAt

  personalInfo          ResumePersonalInfo?
  experiences           ResumeExperience[]
  education             ResumeEducation[]
  sections              ResumeSection[]
  versions              ResumeVersion[]
  scores                ResumeScoreHistory[]

  @@index([userId])
  @@index([resumeType])
}

model ResumePersonalInfo {
  id                    String   @id @default(uuid())
  resumeId              String   @unique
  fullName              String
  professionalTitle     String
  email                 String
  phone                 String
  location              String
  nationality           String?
  summary               String   @db.Text
  
  resume                Resume   @relation(fields: [resumeId], references: [id], onDelete: Cascade)
}

model ResumeExperience {
  id                    String   @id @default(uuid())
  resumeId              String
  jobTitle              String
  companyName           String
  location              String
  startDate             String
  endDate               String
  isCurrent             Boolean  @default(false)
  bulletPoints          String[]

  resume                Resume   @relation(fields: [resumeId], references: [id], onDelete: Cascade)
}

enum ResumeType {
  PROFESSIONAL
  ACADEMIC_CV
  TECHNICAL
  EXECUTIVE
  INTERNATIONAL_UN
}

enum ResumeTemplate {
  MODERN
  PROFESSIONAL
  EXECUTIVE
  CREATIVE
  ACADEMIC
  TECHNICAL
}`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
