import React, { useState } from "react";
import {
  JobMatchResult,
  MatchScoreBreakdown,
  SemanticSearchResult,
  SkillGapAnalysisResult,
  CareerPathPredictionResult,
  CandidateMatchResult
} from "../../types";
import {
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Search,
  Cpu,
  Layers,
  Award,
  BookOpen,
  TrendingUp,
  ShieldCheck,
  Building2,
  Database,
  BarChart2,
  RefreshCw,
  Filter,
  Check,
  XCircle,
  HelpCircle,
  Briefcase,
  ChevronRight,
  Eye,
  EyeOff,
  UserCheck,
  Sliders,
  Compass
} from "lucide-react";

import { Language, TRANSLATIONS } from "../../data/translations";

interface AiJobMatchingPageProps {
  language?: Language;
}

export const AiJobMatchingPage: React.FC<AiJobMatchingPageProps> = ({ language = "en" }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | "match-calculator"
    | "semantic-search"
    | "skill-gap"
    | "career-path"
    | "employer-matching"
    | "system-architecture"
    | "db-schema"
  >("match-calculator");

  // Tab 1: Match Calculator State
  const [candidateSkillsInput, setCandidateSkillsInput] = useState(
    "Node.js, TypeScript, Express, PostgreSQL, Docker, React, REST APIs"
  );
  const [candidateExperienceYears, setCandidateExperienceYears] = useState(5);
  const [candidateEducation, setCandidateEducation] = useState("B.Sc Computer Science");
  const [candidateLocation, setCandidateLocation] = useState("Kabul, Afghanistan / Remote");
  const [targetJobTitle, setTargetJobTitle] = useState("Senior Full Stack & AI Systems Engineer");

  const [matchResult, setMatchResult] = useState<JobMatchResult | null>({
    jobId: "job_match_101",
    jobTitle: "Senior Full Stack & AI Systems Engineer",
    companyName: "UNHCR Regional Tech Mission & Partners",
    location: "Kabul, Afghanistan / Remote",
    isRemote: true,
    salaryRange: "$2,500 - $3,800 / month",
    overallScore: 94,
    scoreBreakdown: {
      skills: 38, // 40
      experience: 23, // 25
      education: 14, // 15
      location: 10, // 10
      careerGoals: 9 // 10
    },
    explanation: {
      matchingPoints: [
        "Your Node.js, TypeScript, and PostgreSQL expertise covers 90% of core technical requirements.",
        "Your 5+ years experience matches senior level requirements.",
        "Your location and remote availability match project deployment guidelines."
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
    }
  });

  // Tab 2: Semantic Search State
  const [semanticQuery, setSemanticQuery] = useState(
    "I need a remote finance job in an NGO with 3 years experience"
  );
  const [semanticSearchResult, setSemanticSearchResult] = useState<SemanticSearchResult | null>({
    query: "I need a remote finance job in an NGO with 3 years experience",
    understoodFilters: {
      category: "Finance & Accounting",
      experienceYears: 3,
      location: "Remote / International",
      isRemote: true,
      extractedKeywords: ["Finance", "NGO", "Remote", "Accounting", "3 Years"]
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
    ]
  });

  // Tab 3: Skill Gap State
  const [skillGapRole, setSkillGapRole] = useState("Mid-Level Software Engineer");
  const [skillGapTarget, setSkillGapTarget] = useState("Senior Cloud AI & Microservices Architect");
  const [skillGapResult, setSkillGapResult] = useState<SkillGapAnalysisResult | null>({
    candidateRole: "Mid-Level Software Engineer",
    targetJobTitle: "Senior Cloud AI & Microservices Architect",
    candidateSkills: ["JavaScript", "Node.js", "Express", "SQL"],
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
    ]
  });

  // Tab 4: Career Path State
  const [careerCurrentRole, setCareerCurrentRole] = useState("Junior Web Developer");
  const [careerTargetRole, setCareerTargetRole] = useState("Chief Technology Officer (CTO)");
  const [careerPathResult, setCareerPathResult] = useState<CareerPathPredictionResult | null>({
    currentRole: "Junior Web Developer",
    targetRole: "Chief Technology Officer (CTO)",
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
    summaryAdvice: "Focus first on mastering TypeScript, PostgreSQL indexing, and cloud containerization before transitioning to engineering management."
  });

  // Tab 5: Employer Candidate Ranking State
  const [employerJobTitle, setEmployerJobTitle] = useState("Lead Cloud Architect");
  const [enableAntiBias, setEnableAntiBias] = useState(false);
  const [candidateRankings, setCandidateRankings] = useState<CandidateMatchResult[]>([
    {
      candidateId: "cand_101",
      candidateName: "Ahmad Rashid Mohammadi",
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
      candidateName: "Farida Rahimi",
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
  ]);

  // Loading States
  const [isCalculatingMatch, setIsCalculatingMatch] = useState(false);
  const [isSearchingSemantic, setIsSearchingSemantic] = useState(false);
  const [isAnalyzingSkillGap, setIsAnalyzingSkillGap] = useState(false);
  const [isPredictingCareer, setIsPredictingCareer] = useState(false);
  const [isRankingCandidates, setIsRankingCandidates] = useState(false);

  // Handlers
  const handleCalculateMatch = async () => {
    setIsCalculatingMatch(true);
    try {
      const skillsArray = candidateSkillsInput.split(",").map((s) => s.trim());
      const res = await fetch("/api/ai/match-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateSkills: skillsArray,
          candidateExperienceYears,
          candidateEducation,
          candidateLocation,
          targetJobTitle
        })
      });
      const data = await res.json();
      setMatchResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCalculatingMatch(false);
    }
  };

  const handleRunSemanticSearch = async () => {
    setIsSearchingSemantic(true);
    try {
      const res = await fetch("/api/ai/semantic-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: semanticQuery })
      });
      const data = await res.json();
      setSemanticSearchResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearchingSemantic(false);
    }
  };

  const handleRunSkillGap = async () => {
    setIsAnalyzingSkillGap(true);
    try {
      const res = await fetch("/api/ai/skill-gap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateRole: skillGapRole,
          targetJobTitle: skillGapTarget,
          candidateSkills: ["Node.js", "Express", "SQL"]
        })
      });
      const data = await res.json();
      setSkillGapResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingSkillGap(false);
    }
  };

  const handleRunCareerPath = async () => {
    setIsPredictingCareer(true);
    try {
      const res = await fetch("/api/ai/career-path", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentRole: careerCurrentRole,
          targetRole: careerTargetRole
        })
      });
      const data = await res.json();
      setCareerPathResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsPredictingCareer(false);
    }
  };

  const handleRunEmployerRanking = async () => {
    setIsRankingCandidates(true);
    try {
      const res = await fetch("/api/ai/best-candidates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle: employerJobTitle,
          requiredSkills: ["Node.js", "TypeScript", "PostgreSQL"],
          enableAntiBias
        })
      });
      const data = await res.json();
      if (data.topCandidates) {
        setCandidateRankings(data.topCandidates);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRankingCandidates(false);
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
                <Sparkles className="w-3.5 h-3.5 text-emerald-300 animate-spin" /> PART 7: RECRUITMENT MATCHING BRAIN
              </span>
              <span className="text-xs font-mono text-slate-400">• Multi-Vector Score Engine</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
              AI Job Matching Engine & Intelligent Recommendation System
            </h1>
            <p className="text-xs lg:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Vector-based job matching algorithm evaluating Skills (40%), Experience (25%), Education (15%), Location (10%), and Career Goals (10%) with explainable match breakdowns, natural language search, skill gap roadmaps, and anti-bias candidate ranking.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCalculateMatch}
              disabled={isCalculatingMatch}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:opacity-90 text-white font-bold text-xs shadow-xl shadow-emerald-950/50 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <Zap className="w-4 h-4 text-emerald-300" />
              <span>{isCalculatingMatch ? "Calculating Multi-Vector Match..." : "Run AI Match Score"}</span>
            </button>
          </div>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab("match-calculator")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "match-calculator" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" /> 1. Match Calculator (40/25/15/10/10)
          </button>

          <button
            onClick={() => setActiveTab("semantic-search")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "semantic-search" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Search className="w-3.5 h-3.5" /> 2. Natural Language Semantic Search
          </button>

          <button
            onClick={() => setActiveTab("skill-gap")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "skill-gap" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> 3. Skill Gap & Learning Roadmap
          </button>

          <button
            onClick={() => setActiveTab("career-path")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "career-path" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" /> 4. Career Path Forecasting
          </button>

          <button
            onClick={() => setActiveTab("employer-matching")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "employer-matching" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" /> 5. Employer Anti-Bias Candidate Ranking
          </button>

          <button
            onClick={() => setActiveTab("system-architecture")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "system-architecture" ? "bg-purple-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" /> 6. Embedding & Vector Search Architecture
          </button>

          <button
            onClick={() => setActiveTab("db-schema")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "db-schema" ? "bg-rose-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Database className="w-3.5 h-3.5" /> 7. PostgreSQL DDL Database Schema
          </button>
        </div>
      </div>

      {/* SECTION 1: CANDIDATE MULTI-VECTOR MATCH CALCULATOR */}
      {activeTab === "match-calculator" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          {/* Left Inputs */}
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4 text-xs">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <Sliders className="w-4 h-4 text-emerald-400" /> Candidate Profile & Role Targets
            </h3>

            <div>
              <label className="text-slate-400 block mb-1 font-mono">Candidate Technical & Soft Skills</label>
              <textarea
                rows={3}
                value={candidateSkillsInput}
                onChange={(e) => setCandidateSkillsInput(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500 font-mono"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Years Experience</label>
                <input
                  type="number"
                  value={candidateExperienceYears}
                  onChange={(e) => setCandidateExperienceYears(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Highest Education</label>
                <input
                  type="text"
                  value={candidateEducation}
                  onChange={(e) => setCandidateEducation(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-mono">Location / Remote Preference</label>
              <input
                type="text"
                value={candidateLocation}
                onChange={(e) => setCandidateLocation(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-mono">Target Job Role Title</label>
              <input
                type="text"
                value={targetJobTitle}
                onChange={(e) => setTargetJobTitle(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              onClick={handleCalculateMatch}
              disabled={isCalculatingMatch}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-emerald-200" />
              <span>{isCalculatingMatch ? "Evaluating Multi-Vector Algorithm..." : "Calculate AI Match Breakdown"}</span>
            </button>
          </div>

          {/* Right Results Sheet */}
          <div className="lg:col-span-7 space-y-6">
            {matchResult && (
              <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800">
                      JOB COMPATIBILITY RESULT
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-1">{matchResult.jobTitle}</h3>
                    <p className="text-xs text-slate-400 font-mono">{matchResult.companyName} • {matchResult.location}</p>
                  </div>

                  <div className="text-right">
                    <div className="text-3xl font-black text-emerald-400 tracking-tight font-mono">
                      {matchResult.overallScore}%
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">Overall Match Score</span>
                  </div>
                </div>

                {/* Score Components Bar Chart */}
                <div className="space-y-3 bg-slate-950 p-5 rounded-2xl border border-slate-800">
                  <h4 className="text-xs font-mono text-slate-300 font-bold uppercase">Multi-Vector Score Breakdown</h4>

                  <div className="space-y-2 text-xs font-mono">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-300">1. Skills Match (Weight 40%)</span>
                        <span className="text-emerald-400 font-bold">{matchResult.scoreBreakdown.skills} / 40 pts</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${(matchResult.scoreBreakdown.skills / 40) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-300">2. Experience Match (Weight 25%)</span>
                        <span className="text-indigo-400 font-bold">{matchResult.scoreBreakdown.experience} / 25 pts</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${(matchResult.scoreBreakdown.experience / 25) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-300">3. Education Match (Weight 15%)</span>
                        <span className="text-purple-400 font-bold">{matchResult.scoreBreakdown.education} / 15 pts</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-purple-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${(matchResult.scoreBreakdown.education / 15) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-300">4. Location & Remote (Weight 10%)</span>
                        <span className="text-amber-400 font-bold">{matchResult.scoreBreakdown.location} / 10 pts</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-amber-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${(matchResult.scoreBreakdown.location / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-300">5. Career Goals Alignment (Weight 10%)</span>
                        <span className="text-teal-400 font-bold">{matchResult.scoreBreakdown.careerGoals} / 10 pts</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-teal-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${(matchResult.scoreBreakdown.careerGoals / 10) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Explainable AI Explanations */}
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-950/40 rounded-2xl border border-emerald-800/60 space-y-2">
                    <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 uppercase font-mono">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Why This Job Matches You
                    </h4>
                    <ul className="text-xs text-emerald-200 space-y-1 pl-5 list-disc leading-relaxed">
                      {matchResult.explanation.matchingPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-amber-950/40 rounded-2xl border border-amber-800/60 space-y-2">
                    <h4 className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase font-mono">
                      <AlertTriangle className="w-4 h-4 text-amber-400" /> Missing / Unmet Skill Requirements
                    </h4>
                    <ul className="text-xs text-amber-200 space-y-1 pl-5 list-disc leading-relaxed">
                      {matchResult.explanation.missingRequirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 2: NATURAL LANGUAGE SEMANTIC SEARCH */}
      {activeTab === "semantic-search" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              NATURAL LANGUAGE NLP SEARCH
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Semantic AI Conversational Job Search</h3>
            <p className="text-xs text-slate-400 mt-1">
              Search naturally in plain English, Dari, or Pashto (e.g., "I need a remote finance job in an NGO with 3 years experience").
            </p>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={semanticQuery}
              onChange={(e) => setSemanticQuery(e.target.value)}
              placeholder="e.g. I need a remote software engineering role in an NGO..."
              className="flex-1 p-3.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
            />
            <button
              onClick={handleRunSemanticSearch}
              disabled={isSearchingSemantic}
              className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-2xl shadow-lg flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>{isSearchingSemantic ? "Parsing..." : "Semantic Search"}</span>
            </button>
          </div>

          {semanticSearchResult && (
            <div className="space-y-4 pt-2">
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="text-slate-400">
                  Extracted Filters: Category: <span className="text-emerald-400 font-bold">{semanticSearchResult.understoodFilters.category}</span> • Experience: <span className="text-indigo-400 font-bold">{semanticSearchResult.understoodFilters.experienceYears} Years</span> • Remote: <span className="text-amber-400 font-bold">{semanticSearchResult.understoodFilters.isRemote ? "Yes" : "No"}</span>
                </span>
                <div className="flex gap-1.5">
                  {semanticSearchResult.understoodFilters.extractedKeywords?.map((kw, i) => (
                    <span key={i} className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded text-[10px]">
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {semanticSearchResult.results.map((res) => (
                  <div key={res.jobId} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-white text-sm">{res.jobTitle}</h4>
                        <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 text-[10px] font-mono rounded border border-emerald-800">
                          {res.overallScore}% Vector Match
                        </span>
                      </div>
                      <p className="text-slate-400 font-mono">{res.companyName} • {res.location} • {res.salaryRange}</p>
                      <p className="text-slate-300 text-[11px] pt-1">{res.explanation.summary}</p>
                    </div>

                    <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs">
                      Apply With 1-Click
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: SKILL GAP ANALYZER */}
      {activeTab === "skill-gap" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              CAREER UP-SKILLING ENGINE
            </span>
            <h3 className="text-xl font-bold text-white mt-2">AI Skill Gap Analysis & Custom Learning Roadmap</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1 font-mono">Current Candidate Role</label>
              <input
                type="text"
                value={skillGapRole}
                onChange={(e) => setSkillGapRole(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-mono">Target Career Advancement Role</label>
              <input
                type="text"
                value={skillGapTarget}
                onChange={(e) => setSkillGapTarget(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
              />
            </div>
          </div>

          <button
            onClick={handleRunSkillGap}
            disabled={isAnalyzingSkillGap}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-emerald-200" />
            <span>{isAnalyzingSkillGap ? "Analyzing Skill Gaps..." : "Generate Skill Gap Roadmap"}</span>
          </button>

          {skillGapResult && (
            <div className="space-y-6 pt-2">
              <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase">Role Readiness Score</span>
                  <div className="text-2xl font-bold text-emerald-400 font-mono">{skillGapResult.readinessScore}% Ready</div>
                </div>
                <div className="flex gap-2 font-mono text-xs">
                  <span className="px-3 py-1 bg-rose-950/60 text-rose-300 border border-rose-800 rounded-lg">
                    Missing Skills: {skillGapResult.missingSkills.length}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono text-slate-300 font-bold uppercase">Step-By-Step Up-Skilling Roadmap</h4>
                {skillGapResult.roadmap.map((st) => (
                  <div key={st.step} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold font-mono flex items-center justify-center text-xs">
                          {st.step}
                        </span>
                        <h5 className="font-bold text-white text-sm">{st.skillName}</h5>
                        <span className="px-2 py-0.5 bg-amber-950 text-amber-300 text-[10px] font-mono rounded">
                          Priority: {st.priority}
                        </span>
                      </div>
                      <p className="text-slate-400 font-mono pl-8">Est. Time: {st.estimatedTime}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] font-mono text-indigo-400 block">Recommended Resources</span>
                      <p className="text-xs text-slate-300 font-mono">{st.recommendedResources.join(" • ")}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: CAREER PATH FORECASTING */}
      {activeTab === "career-path" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              LONG-TERM CAREER PREDICTION
            </span>
            <h3 className="text-xl font-bold text-white mt-2">AI Multi-Tier Career Path Progression Roadmap</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1 font-mono">Current Starting Position</label>
              <input
                type="text"
                value={careerCurrentRole}
                onChange={(e) => setCareerCurrentRole(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-mono">Ultimate Target Goal Role</label>
              <input
                type="text"
                value={careerTargetRole}
                onChange={(e) => setCareerTargetRole(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
              />
            </div>
          </div>

          <button
            onClick={handleRunCareerPath}
            disabled={isPredictingCareer}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
          >
            <TrendingUp className="w-4 h-4 text-emerald-200" />
            <span>{isPredictingCareer ? "Predicting Career Growth..." : "Forecast Career Path"}</span>
          </button>

          {careerPathResult && (
            <div className="space-y-4 pt-2">
              {careerPathResult.progressionRoadmap.map((step) => (
                <div key={step.stepNumber} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-indigo-950 text-indigo-400 font-mono font-bold rounded border border-indigo-800 text-[11px]">
                        Step {step.stepNumber}: {step.tierLevel}
                      </span>
                      <h4 className="text-sm font-bold text-white">{step.roleTitle}</h4>
                    </div>

                    <span className="font-mono text-emerald-400">{step.salaryExpectation} ({step.estimatedTimeline})</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono">
                    <div>
                      <span className="text-slate-400 block mb-1 font-bold">Key Skills To Unlock</span>
                      <div className="flex flex-wrap gap-1">
                        {step.keySkillsToUnlock.map((sk, i) => (
                          <span key={i} className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded text-[10px]">
                            🔑 {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-400 block mb-1 font-bold">Strategic Recommended Actions</span>
                      <ul className="text-slate-300 space-y-0.5 list-disc pl-4 text-[11px]">
                        {step.recommendedActions.map((act, i) => (
                          <li key={i}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 5: EMPLOYER CANDIDATE MATCHING & ANTI-BIAS SHIELD */}
      {activeTab === "employer-matching" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
                EMPLOYER RECRUITMENT SUITE
              </span>
              <h3 className="text-xl font-bold text-white mt-2">AI Candidate Ranking & Anti-Bias Anonymizer</h3>
            </div>

            {/* Anti-Bias Toggle */}
            <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-2xl border border-slate-800">
              <button
                onClick={() => setEnableAntiBias(!enableAntiBias)}
                className={`p-2 rounded-xl flex items-center gap-2 text-xs font-bold font-mono transition-all ${
                  enableAntiBias ? "bg-emerald-600 text-white" : "bg-slate-800 text-slate-400"
                }`}
              >
                {enableAntiBias ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>Anti-Bias Anonymizer Mode: {enableAntiBias ? "ENABLED" : "DISABLED"}</span>
              </button>
            </div>
          </div>

          <div className="flex gap-2 text-xs">
            <input
              type="text"
              value={employerJobTitle}
              onChange={(e) => setEmployerJobTitle(e.target.value)}
              placeholder="e.g. Lead Cloud Architect"
              className="flex-1 p-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono"
            />
            <button
              onClick={handleRunEmployerRanking}
              disabled={isRankingCandidates}
              className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl"
            >
              {isRankingCandidates ? "Ranking..." : "Rank Top Candidates"}
            </button>
          </div>

          <div className="space-y-3">
            {candidateRankings.map((cand, idx) => (
              <div key={cand.candidateId} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold font-mono flex items-center justify-center text-xs">
                      #{idx + 1}
                    </span>
                    <h4 className="font-bold text-white text-sm">
                      {enableAntiBias ? cand.anonymizedName : cand.candidateName}
                    </h4>
                    <span className="px-2.5 py-0.5 bg-emerald-950 text-emerald-400 font-mono text-[10px] rounded border border-emerald-800">
                      {cand.overallMatchScore}% Match
                    </span>
                  </div>
                  <p className="text-slate-400 font-mono">{cand.candidateTitle} • {cand.experienceYears} Years Exp • {cand.location}</p>
                  <p className="text-slate-300 text-[11px] pt-1">
                    ✓ {cand.matchReasons.join(" • ")}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs">
                    View Verified Profile
                  </button>
                  <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs">
                    Invite to Interview
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 6: SYSTEM ARCHITECTURE */}
      {activeTab === "system-architecture" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2.5 py-1 rounded border border-purple-800">
              MACHINE LEARNING PIPELINE
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Vector Search & Embedding Model Architecture</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-3 text-center text-xs font-mono">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-purple-400 block font-bold mb-1">1. Ingestion</span>
              <p className="text-slate-400 text-[10px]">Candidate Resumes & Vacancy Descriptions</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-indigo-400 block font-bold mb-1">2. Chunking</span>
              <p className="text-slate-400 text-[10px]">Tokenized Skill Sections & Metrics</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-emerald-400 block font-bold mb-1">3. Embeddings</span>
              <p className="text-slate-400 text-[10px]">768-dim Vector Space Representation</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-amber-400 block font-bold mb-1">4. Vector Index</span>
              <p className="text-slate-400 text-[10px]">pgvector HNSW Cosine Indexing</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-teal-400 block font-bold mb-1">5. Gemini 2.5</span>
              <p className="text-slate-400 text-[10px]">Multi-Vector Score Weighting</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-pink-400 block font-bold mb-1">6. Ranking</span>
              <p className="text-slate-400 text-[10px]">Explainable Candidate & Job Output</p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 7: POSTGRESQL DATABASE SCHEMA */}
      {activeTab === "db-schema" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-4 animate-fadeIn">
          <span className="text-xs font-mono text-rose-400 bg-rose-950 px-2.5 py-1 rounded border border-rose-800">
            PRISMA / POSTGRESQL DDL SCHEMAS
          </span>
          <h3 className="text-xl font-bold text-white">Matching Engine & Vector Search Models</h3>

          <pre className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-rose-300 font-mono overflow-x-auto leading-relaxed">
{`-- PostgreSQL Schema for Part 7: AI Job Matching Engine & Vector System

CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE "JobMatchScores" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "userId" TEXT NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
    "jobId" TEXT NOT NULL REFERENCES "Jobs"("id") ON DELETE CASCADE,
    "overallScore" INT NOT NULL CHECK (overallScore >= 0 AND overallScore <= 100),
    "skillsScore" INT NOT NULL DEFAULT 0,
    "experienceScore" INT NOT NULL DEFAULT 0,
    "educationScore" INT NOT NULL DEFAULT 0,
    "locationScore" INT NOT NULL DEFAULT 0,
    "careerGoalsScore" INT NOT NULL DEFAULT 0,
    "matchingPoints" TEXT[] DEFAULT '{}',
    "missingRequirements" TEXT[] DEFAULT '{}',
    "recommendedCertifications" TEXT[] DEFAULT '{}',
    "calculatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "unique_user_job_match" UNIQUE ("userId", "jobId")
);

CREATE TABLE "SkillGapAnalyses" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "userId" TEXT NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
    "currentRole" VARCHAR(255) NOT NULL,
    "targetRole" VARCHAR(255) NOT NULL,
    "readinessScore" INT NOT NULL DEFAULT 50,
    "missingSkills" TEXT[] DEFAULT '{}',
    "roadmapJson" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "CareerRoadmaps" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "userId" TEXT NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
    "currentRole" VARCHAR(255) NOT NULL,
    "targetRole" VARCHAR(255) NOT NULL,
    "stepsJson" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "JobEmbeddings" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "jobId" TEXT NOT NULL UNIQUE REFERENCES "Jobs"("id") ON DELETE CASCADE,
    "embedding" vector(768) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);`}
          </pre>
        </div>
      )}
    </div>
  );
};
