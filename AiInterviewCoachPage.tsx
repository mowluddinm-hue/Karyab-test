import React, { useState } from "react";
import {
  Bot,
  Mic,
  MicOff,
  Video,
  Send,
  Sparkles,
  Award,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Clock,
  BookOpen,
  Briefcase,
  Database,
  Users,
  ShieldAlert,
  Zap,
  TrendingUp,
  FileText,
  UserCheck,
  RefreshCw,
  Sliders,
  ChevronRight,
  Layers
} from "lucide-react";
import {
  InterviewScenario,
  InterviewQuestionItem,
  InterviewAnswerEvaluation,
  VoiceAnalyticsResult,
  VideoAnalyticsResult,
  InterviewFinalReport,
  EmployerInterviewTemplate
} from "../../types";

import { Language, TRANSLATIONS } from "../../data/translations";

interface AiInterviewCoachPageProps {
  language?: Language;
}

export const AiInterviewCoachPage: React.FC<AiInterviewCoachPageProps> = ({ language = "en" }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  const [activeTab, setActiveTab] = useState<
    "VIRTUAL_ROOM" | "SCENARIO_GEN" | "STAR_TRAINER" | "FINAL_REPORT" | "EMPLOYER_KIT" | "MEMORY_PROGRESS" | "DB_SCHEMA"
  >("VIRTUAL_ROOM");

  // State: Virtual Room
  const [role, setRole] = useState("Senior Full Stack Systems Architect");
  const [company, setCompany] = useState("UNHCR & Global Tech Partner");
  const [interviewType, setInterviewType] = useState<"HR" | "TECHNICAL" | "BEHAVIORAL" | "EXECUTIVE" | "INTERNATIONAL_UN">("TECHNICAL");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [questions, setQuestions] = useState<InterviewQuestionItem[]>([
    {
      id: "q_init_1",
      questionText: "Can you describe a situation where you had to refactor a monolithic backend into high-performance microservices under tight deadlines?",
      difficulty: "INTERMEDIATE",
      category: "TECHNICAL_CORE",
      expectedKeyPoints: ["Architecture isolation", "Zero downtime deployment", "Database indexing & caching", "Quantified latency impact"]
    },
    {
      id: "q_init_2",
      questionText: "How do you handle schema migrations in high-concurrency PostgreSQL databases without locking tables or degrading service availability?",
      difficulty: "ADVANCED",
      category: "SYSTEM_DESIGN",
      expectedKeyPoints: ["Dual-write strategy", "Ghost tables / pg_repack", "Zero-downtime migrations", "Backward compatibility"]
    },
    {
      id: "q_init_3",
      questionText: "Tell us about a critical disagreement with a senior team stakeholder on technical architecture and how you resolved it using data.",
      difficulty: "INTERMEDIATE",
      category: "BEHAVIORAL_STAR",
      expectedKeyPoints: ["STAR method structure", "Benchmarking evidence", "Stakeholder alignment", "Business impact focus"]
    }
  ]);

  const [userAnswer, setUserAnswer] = useState(
    "In my previous role as Lead Systems Architect, our monolithic Node.js backend suffered high response times during peak loads. I isolated authentication and job processing into gRPC microservices backed by Redis caching, which reduced average response latency by 40% and maintained 99.99% system availability."
  );

  const [isEvaluating, setIsEvaluating] = useState(false);
  const [answerEvaluation, setAnswerEvaluation] = useState<InterviewAnswerEvaluation | null>(null);
  const [voiceAnalytics, setVoiceAnalytics] = useState<VoiceAnalyticsResult | null>(null);
  const [videoAnalytics, setVideoAnalytics] = useState<VideoAnalyticsResult | null>(null);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);

  // State: Scenario Builder
  const [scenarioRole, setScenarioRole] = useState("Lead AI Infrastructure Engineer");
  const [scenarioCompany, setScenarioCompany] = useState("Karyab AI Enterprise");
  const [scenarioType, setScenarioType] = useState<"HR" | "TECHNICAL" | "BEHAVIORAL" | "EXECUTIVE" | "INTERNATIONAL_UN">("TECHNICAL");
  const [scenarioLevel, setScenarioLevel] = useState<"ENTRY" | "MID" | "SENIOR" | "LEAD" | "EXECUTIVE">("SENIOR");
  const [scenarioDescription, setScenarioDescription] = useState("Building high-concurrency AI search and LLM pipelines.");
  const [createdScenario, setCreatedScenario] = useState<InterviewScenario | null>(null);
  const [isCreatingScenario, setIsCreatingScenario] = useState(false);

  // State: STAR Method Trainer
  const [starSituation, setStarSituation] = useState("Our legacy monolithic database crashed during a regional candidate application surge.");
  const [starTask, setStarTask] = useState("I was tasked with restoring system operational stability within 2 hours without data loss.");
  const [starAction, setStarAction] = useState("I implemented Redis query caching, re-indexed core PostgreSQL tables, and added connection pooling.");
  const [starResult, setStarResult] = useState("System restored in 45 minutes with 50% faster query execution and zero data corruption.");
  const [starFeedback, setStarFeedback] = useState<any>(null);
  const [isAnalyzingStar, setIsAnalyzingStar] = useState(false);

  // State: Final Report
  const [finalReport, setFinalReport] = useState<InterviewFinalReport | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // State: Employer Kit
  const [employerRole, setEmployerRole] = useState("Senior DevOps & Security Officer");
  const [employerDept, setEmployerDept] = useState("Cloud Security & Infrastructure");
  const [employerTemplate, setEmployerTemplate] = useState<EmployerInterviewTemplate | null>(null);
  const [isGeneratingEmployerKit, setIsGeneratingEmployerKit] = useState(false);

  // Handlers
  const handleEvaluateAnswer = async () => {
    setIsEvaluating(true);
    setAnswerEvaluation(null);

    try {
      // 1. Evaluate Text Answer
      const res = await fetch("/api/interview/evaluate-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          questionText: questions[currentQuestionIndex]?.questionText || "",
          userResponse: userAnswer
        })
      });
      const evalData = await res.json();
      setAnswerEvaluation(evalData);

      // 2. Fetch Voice Speech Analytics
      const voiceRes = await fetch("/api/voice/analyze-speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcriptText: userAnswer,
          durationSeconds: 35
        })
      });
      const voiceData = await voiceRes.json();
      setVoiceAnalytics(voiceData);

      // 3. Fetch Video / Visual Coaching Analytics
      const videoRes = await fetch("/api/video/analyze-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
      });
      const videoData = await videoRes.json();
      setVideoAnalytics(videoData);
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleCreateScenario = async () => {
    setIsCreatingScenario(true);
    try {
      const res = await fetch("/api/interview/create-scenario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetRole: scenarioRole,
          companyName: scenarioCompany,
          interviewType: scenarioType,
          experienceLevel: scenarioLevel,
          jobDescription: scenarioDescription
        })
      });
      const data = await res.json();
      setCreatedScenario(data);

      // Also generate job-specific questions
      const qRes = await fetch("/api/interview/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetRole: scenarioRole,
          interviewType: scenarioType,
          candidateSkills: ["Node.js", "TypeScript", "PostgreSQL"]
        })
      });
      const qData = await qRes.json();
      if (qData.questions) {
        setQuestions(qData.questions);
        setRole(scenarioRole);
        setCompany(scenarioCompany);
        setInterviewType(scenarioType);
        setCurrentQuestionIndex(0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsCreatingScenario(false);
    }
  };

  const handleAnalyzeStarMethod = async () => {
    setIsAnalyzingStar(true);
    try {
      const fullResponse = `Situation: ${starSituation} Task: ${starTask} Action: ${starAction} Result: ${starResult}`;
      const res = await fetch("/api/interview/evaluate-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: "Senior Engineering Specialist",
          questionText: "Describe a high-stakes technical emergency and how you handled it.",
          userResponse: fullResponse
        })
      });
      const data = await res.json();
      setStarFeedback(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingStar(false);
    }
  };

  const handleGenerateFinalReport = async () => {
    setIsGeneratingReport(true);
    try {
      const res = await fetch("/api/interview/final-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioId: createdScenario?.scenarioId || "scen_default",
          sessionResponses: [
            { question: questions[0]?.questionText, answer: userAnswer, score: answerEvaluation?.overallScore || 89 }
          ]
        })
      });
      const data = await res.json();
      setFinalReport(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const handleGenerateEmployerKit = async () => {
    setIsGeneratingEmployerKit(true);
    try {
      const res = await fetch("/api/interview/employer-template", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle: employerRole,
          department: employerDept
        })
      });
      const data = await res.json();
      setEmployerTemplate(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingEmployerKit(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
                PART 9: AI INTERVIEW COACH & VIRTUAL RECRUITMENT ASSISTANT
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30 text-[10px] font-mono">
                VOICE & STAR ENGINE
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight mt-3 flex items-center gap-2">
              Virtual AI Interviewer & Intelligent Coaching Suite
            </h2>
            <p className="text-slate-400 text-sm max-w-3xl mt-1">
              Simulate realistic HR, Technical, Behavioral, and Executive interviews with voice speech analytics, STAR method refactoring, and ethical coaching.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950 px-4 py-3 rounded-xl border border-slate-800 shrink-0">
            <Bot className="w-8 h-8 text-emerald-400" />
            <div>
              <span className="text-[10px] text-slate-400 font-mono block">AI INTERVIEWER PERSONA</span>
              <span className="text-xs font-bold text-white">Amina Al-Hassan (Lead Evaluator)</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            onClick={() => setActiveTab("VIRTUAL_ROOM")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "VIRTUAL_ROOM"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Virtual Interview Room</span>
          </button>

          <button
            onClick={() => setActiveTab("SCENARIO_GEN")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "SCENARIO_GEN"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Scenario & Question Generator</span>
          </button>

          <button
            onClick={() => setActiveTab("STAR_TRAINER")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "STAR_TRAINER"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>STAR Method Trainer</span>
          </button>

          <button
            onClick={() => setActiveTab("FINAL_REPORT")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "FINAL_REPORT"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Award className="w-4 h-4" />
            <span>AI Interview Scorecard Report</span>
          </button>

          <button
            onClick={() => setActiveTab("EMPLOYER_KIT")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "EMPLOYER_KIT"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Employer Interview Kit</span>
          </button>

          <button
            onClick={() => setActiveTab("MEMORY_PROGRESS")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
              activeTab === "MEMORY_PROGRESS"
                ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/30"
                : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Memory & Progress Tracker</span>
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
            <span>DDL Schema & Architecture</span>
          </button>
        </div>
      </div>

      {/* TAB 1: VIRTUAL INTERVIEW ROOM */}
      {activeTab === "VIRTUAL_ROOM" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel: Camera & Question Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="relative aspect-video rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex flex-col items-center justify-center p-4 text-center">
                <div className="w-20 h-20 rounded-full bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-2 animate-pulse">
                  <Bot className="w-10 h-10" />
                </div>
                <span className="text-sm font-bold text-white">Amina Al-Hassan</span>
                <span className="text-xs text-slate-400">Lead Technical Interviewer • {company}</span>
                <span className="text-[10px] text-emerald-400 font-mono mt-1 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  LIVE AI INTERVIEW SESSION IN PROGRESS
                </span>

                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur px-2.5 py-1 rounded text-[10px] text-slate-300 border border-slate-800 font-mono">
                  Stage: {interviewType} ({currentQuestionIndex + 1}/{questions.length})
                </div>
              </div>

              {/* Question Navigation */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400 uppercase">Question {currentQuestionIndex + 1} of {questions.length}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono">
                    {questions[currentQuestionIndex]?.difficulty || "INTERMEDIATE"}
                  </span>
                </div>
                <p className="text-xs text-white font-medium leading-relaxed">
                  "{questions[currentQuestionIndex]?.questionText}"
                </p>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    disabled={currentQuestionIndex === 0}
                    onClick={() => {
                      setCurrentQuestionIndex(currentQuestionIndex - 1);
                      setAnswerEvaluation(null);
                    }}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 disabled:opacity-40"
                  >
                    Previous Question
                  </button>

                  <button
                    disabled={currentQuestionIndex === questions.length - 1}
                    onClick={() => {
                      setCurrentQuestionIndex(currentQuestionIndex + 1);
                      setAnswerEvaluation(null);
                    }}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-800 disabled:opacity-40"
                  >
                    Next Question
                  </button>
                </div>
              </div>

              {/* User Answer Textarea */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-slate-400 font-medium">Your Response (Type or Use Voice Simulator)</label>
                  <button
                    onClick={() => setIsRecordingVoice(!isRecordingVoice)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono flex items-center gap-1.5 ${
                      isRecordingVoice
                        ? "bg-rose-500/20 text-rose-400 border border-rose-500/40 animate-pulse"
                        : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-white"
                    }`}
                  >
                    {isRecordingVoice ? <MicOff className="w-3 h-3" /> : <Mic className="w-3 h-3" />}
                    <span>{isRecordingVoice ? "Recording Voice..." : "Simulate Speech-to-Text"}</span>
                  </button>
                </div>

                <textarea
                  rows={5}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Structure your answer using the STAR method (Situation, Task, Action, Result)..."
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                ></textarea>
              </div>

              <button
                onClick={handleEvaluateAnswer}
                disabled={isEvaluating}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all disabled:opacity-50"
              >
                {isEvaluating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Evaluating STAR Method & Voice Pacing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Answer & Evaluate Performance</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Panel: AI Scoring & Multi-Metric Analysis */}
          <div className="lg:col-span-7 space-y-6">
            {answerEvaluation ? (
              <div className="space-y-6 animate-fadeIn">
                {/* Score Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 font-mono block uppercase">Overall Score</span>
                    <span className="text-3xl font-extrabold text-emerald-400 font-mono block my-1">
                      {answerEvaluation.overallScore}/100
                    </span>
                    <span className="text-[10px] text-slate-400 block">High Match Rate</span>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 font-mono block uppercase">Content Quality</span>
                    <span className="text-2xl font-bold text-blue-400 font-mono block my-1">
                      {answerEvaluation.contentQualityScore}%
                    </span>
                    <span className="text-[10px] text-slate-400 block">Technical Depth</span>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 font-mono block uppercase">Accuracy & Relevance</span>
                    <span className="text-2xl font-bold text-indigo-400 font-mono block my-1">
                      {answerEvaluation.accuracyScore}%
                    </span>
                    <span className="text-[10px] text-slate-400 block">Precise Terminology</span>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 font-mono block uppercase">STAR Method</span>
                    <span className="text-2xl font-bold text-purple-400 font-mono block my-1">
                      {answerEvaluation.technicalDepthScore}%
                    </span>
                    <span className="text-[10px] text-slate-400 block">Quantified Impact</span>
                  </div>
                </div>

                {/* STAR Method Evaluation Dissection */}
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span>STAR Method Dissection & Evaluation</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">Situation</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{answerEvaluation.starMethodEvaluation?.situation}</p>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-[10px] font-mono text-blue-400 font-bold uppercase block">Task</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{answerEvaluation.starMethodEvaluation?.task}</p>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase block">Action</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{answerEvaluation.starMethodEvaluation?.action}</p>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-[10px] font-mono text-purple-400 font-bold uppercase block">Result</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{answerEvaluation.starMethodEvaluation?.result}</p>
                    </div>
                  </div>
                </div>

                {/* Voice Speech Analytics & Body Language Feedback */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Voice Analytics */}
                  <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-3">
                    <h4 className="text-xs font-bold text-white flex items-center gap-2">
                      <Mic className="w-4 h-4 text-emerald-400" />
                      <span>Voice Speech & Pacing Metrics</span>
                    </h4>

                    {voiceAnalytics && (
                      <div className="space-y-2 text-xs text-slate-300">
                        <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-slate-400">Speaking Speed:</span>
                          <span className="font-mono text-emerald-400 font-bold">
                            {voiceAnalytics.speakingSpeedWpm} WPM ({voiceAnalytics.speedRating})
                          </span>
                        </div>

                        <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-slate-400">Fillers Detected:</span>
                          <span className="font-mono text-slate-200">
                            {voiceAnalytics.fillerWordsCount} words ({voiceAnalytics.detectedFillers?.join(", ")})
                          </span>
                        </div>

                        <p className="text-[11px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-800 italic">
                          "{voiceAnalytics.pauseAnalysis}"
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Visual Body Language Coaching */}
                  <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-3">
                    <h4 className="text-xs font-bold text-white flex items-center gap-2">
                      <Video className="w-4 h-4 text-blue-400" />
                      <span>Ethical AI Visual Coaching</span>
                    </h4>

                    {videoAnalytics && (
                      <div className="space-y-2 text-xs text-slate-300">
                        <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-slate-400">Eye Alignment:</span>
                          <span className="font-mono text-blue-400 font-bold">{videoAnalytics.eyeContactScore}%</span>
                        </div>

                        <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-slate-400">Posture Stability:</span>
                          <span className="font-mono text-emerald-400 font-bold">{videoAnalytics.postureScore}%</span>
                        </div>

                        <p className="text-[10px] text-slate-500 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                          {videoAnalytics.ethicalGuardrailNotice}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Model Exemplary Answer */}
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-2">
                  <span className="text-xs font-mono text-purple-400 font-bold uppercase block">Model Exemplary STAR Answer</span>
                  <p className="text-xs text-slate-200 leading-relaxed font-sans bg-slate-950 p-4 rounded-xl border border-slate-800">
                    {answerEvaluation.improvedSuggestedAnswer}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 rounded-2xl p-12 border border-slate-800 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                  <Bot className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-white">Interactive Virtual AI Interviewer Ready</h3>
                <p className="text-slate-400 text-xs max-w-md mx-auto">
                  Review the question on the left, type or dictate your answer using the STAR method, and click 'Submit Answer' to receive multi-metric scoring.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SCENARIO & QUESTION GENERATOR */}
      {activeTab === "SCENARIO_GEN" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-emerald-400" />
              <span>Create Custom Interview Scenario</span>
            </h3>
            <p className="text-xs text-slate-400">
              Configure target job details, company background, and interview type to generate realistic questions.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Target Job Role</label>
                <input
                  type="text"
                  value={scenarioRole}
                  onChange={(e) => setScenarioRole(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Target Company or Organization</label>
                <input
                  type="text"
                  value={scenarioCompany}
                  onChange={(e) => setScenarioCompany(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Interview Mode</label>
                  <select
                    value={scenarioType}
                    onChange={(e: any) => setScenarioType(e.target.value)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                  >
                    <option value="HR">HR Interview</option>
                    <option value="TECHNICAL">Technical Deep Dive</option>
                    <option value="BEHAVIORAL">Behavioral STAR</option>
                    <option value="EXECUTIVE">Executive Leadership</option>
                    <option value="INTERNATIONAL_UN">UN & NGO Global</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Experience Level</label>
                  <select
                    value={scenarioLevel}
                    onChange={(e: any) => setScenarioLevel(e.target.value)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                  >
                    <option value="ENTRY">Entry Level</option>
                    <option value="MID">Mid Level</option>
                    <option value="SENIOR">Senior Level</option>
                    <option value="LEAD">Lead / Manager</option>
                    <option value="EXECUTIVE">C-Suite Executive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Job Context / Description</label>
                <textarea
                  rows={3}
                  value={scenarioDescription}
                  onChange={(e) => setScenarioDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                ></textarea>
              </div>

              <button
                onClick={handleCreateScenario}
                disabled={isCreatingScenario}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all disabled:opacity-50"
              >
                {isCreatingScenario ? "Building AI Scenario..." : "Generate Interview Scenario & Questions"}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white">Generated Scenario & Question Bank</h3>

            {createdScenario ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400">{createdScenario.personaName}</span>
                    <span className="text-[10px] font-mono text-slate-400">{createdScenario.personaTitle}</span>
                  </div>
                  <p className="text-xs text-slate-300">{createdScenario.companyContext}</p>
                </div>

                <div className="space-y-3">
                  <span className="text-xs font-mono text-slate-400 uppercase block">Generated Job-Specific Questions</span>
                  {questions.map((q, idx) => (
                    <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-white">Question {idx + 1} ({q.difficulty})</span>
                        <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-mono">{q.category}</span>
                      </div>
                      <p className="text-xs text-slate-300 font-medium">{q.questionText}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {q.expectedKeyPoints?.map((kp, i) => (
                          <span key={i} className="px-2 py-0.5 rounded bg-slate-900 text-slate-400 text-[10px]">
                            • {kp}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-500 text-xs">
                Fill out scenario details and click 'Generate Interview Scenario & Questions'
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: STAR METHOD TRAINER */}
      {activeTab === "STAR_TRAINER" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span>STAR Method Answer Builder</span>
            </h3>
            <p className="text-xs text-slate-400">
              Break down your behavioral interview answers into Situation, Task, Action, and Result components.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-emerald-400 block mb-1">1. Situation (Background & Context)</label>
                <textarea
                  rows={2}
                  value={starSituation}
                  onChange={(e) => setStarSituation(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                ></textarea>
              </div>

              <div>
                <label className="text-xs font-bold text-blue-400 block mb-1">2. Task (Responsibility & Challenge)</label>
                <textarea
                  rows={2}
                  value={starTask}
                  onChange={(e) => setStarTask(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                ></textarea>
              </div>

              <div>
                <label className="text-xs font-bold text-indigo-400 block mb-1">3. Action (Your Direct Technical Contribution)</label>
                <textarea
                  rows={2}
                  value={starAction}
                  onChange={(e) => setStarAction(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                ></textarea>
              </div>

              <div>
                <label className="text-xs font-bold text-purple-400 block mb-1">4. Result (Quantified Metrics & Business Outcome)</label>
                <textarea
                  rows={2}
                  value={starResult}
                  onChange={(e) => setStarResult(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                ></textarea>
              </div>

              <button
                onClick={handleAnalyzeStarMethod}
                disabled={isAnalyzingStar}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg transition-all disabled:opacity-50"
              >
                {isAnalyzingStar ? "Refactoring Answer..." : "Analyze & Optimize STAR Response"}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white">AI STAR Method Feedback</h3>

            {starFeedback ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-emerald-950/40 p-4 rounded-xl border border-emerald-500/30 text-center">
                  <span className="text-xs text-slate-400 font-mono">STAR Compliance Score</span>
                  <span className="text-3xl font-extrabold text-emerald-400 font-mono block my-1">
                    {starFeedback.overallScore}/100
                  </span>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-xs font-mono text-purple-400 uppercase font-bold block">Optimized Unified Response</span>
                  <p className="text-xs text-slate-200 leading-relaxed">{starFeedback.improvedSuggestedAnswer}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-500 text-xs">
                Fill out the 4 STAR fields and click 'Analyze & Optimize STAR Response'
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: FINAL INTERVIEW REPORT */}
      {activeTab === "FINAL_REPORT" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-400" />
                <span>AI Personal Interview Performance Report</span>
              </h3>
              <p className="text-xs text-slate-400">
                Detailed evaluation report summarizing readiness levels, category strengths, and actionable improvement steps.
              </p>
            </div>

            <button
              onClick={handleGenerateFinalReport}
              disabled={isGeneratingReport}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg transition-all disabled:opacity-50"
            >
              {isGeneratingReport ? "Generating Report..." : "Generate Post-Session Report"}
            </button>
          </div>

          {finalReport ? (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-2">
                  <span className="text-xs text-slate-400 font-mono block uppercase">Overall Readiness Score</span>
                  <span className="text-5xl font-extrabold text-emerald-400 font-mono block my-2">
                    {finalReport.overallScore}/100
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold inline-block">
                    {finalReport.readinessLevel}
                  </span>
                </div>

                <div className="md:col-span-2 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <h4 className="text-xs font-bold text-white uppercase font-mono">Competency Breakdown</h4>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block">Technical Competency</span>
                      <span className="text-lg font-bold text-emerald-400 font-mono">
                        {finalReport.categoryScores?.technicalCompetency}%
                      </span>
                    </div>

                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block">STAR Structure</span>
                      <span className="text-lg font-bold text-blue-400 font-mono">
                        {finalReport.categoryScores?.starMethodStructure}%
                      </span>
                    </div>

                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block">Communication Pacing</span>
                      <span className="text-lg font-bold text-indigo-400 font-mono">
                        {finalReport.categoryScores?.communicationPacing}%
                      </span>
                    </div>

                    <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                      <span className="text-slate-400 block">Problem Solving</span>
                      <span className="text-lg font-bold text-purple-400 font-mono">
                        {finalReport.categoryScores?.problemSolving}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Plan */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="text-sm font-bold text-white">Actionable Step-by-Step Improvement Plan</h4>
                <div className="space-y-3">
                  {finalReport.actionableImprovementPlan?.map((plan, i) => (
                    <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center text-xs font-mono font-bold shrink-0">
                        {plan.step}
                      </span>
                      <div>
                        <h5 className="text-xs font-bold text-white">{plan.title}</h5>
                        <p className="text-xs text-slate-400 mt-0.5">{plan.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-500 text-xs">
              Click 'Generate Post-Session Report' to view your performance scorecard.
            </div>
          )}
        </div>
      )}

      {/* TAB 5: EMPLOYER INTERVIEW KIT */}
      {activeTab === "EMPLOYER_KIT" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-400" />
              <span>Employer Interview Kit Generator</span>
            </h3>
            <p className="text-xs text-slate-400">
              Generate structured interview question rubrics and candidate evaluation scorecards for hiring managers.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Target Job Title</label>
                <input
                  type="text"
                  value={employerRole}
                  onChange={(e) => setEmployerRole(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Department</label>
                <input
                  type="text"
                  value={employerDept}
                  onChange={(e) => setEmployerDept(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
                />
              </div>

              <button
                onClick={handleGenerateEmployerKit}
                disabled={isGeneratingEmployerKit}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg transition-all disabled:opacity-50"
              >
                {isGeneratingEmployerKit ? "Generating Kit..." : "Generate Interview Rubric & Kit"}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white">Interview Rubric & Kit Output</h3>

            {employerTemplate ? (
              <div className="space-y-4 animate-fadeIn">
                {employerTemplate.questionRubric?.map((rubric, idx) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-emerald-400">{rubric.stage}</span>
                      <span className="text-[10px] font-mono text-slate-400">{rubric.duration}</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {rubric.questions?.map((q, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-400">•</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-slate-500 text-xs">
                Fill out job details and click 'Generate Interview Rubric & Kit'
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: MEMORY & PROGRESS TRACKER */}
      {activeTab === "MEMORY_PROGRESS" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span>AI Interview Memory System & Historical Progress</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-mono block">Total Practice Sessions</span>
              <span className="text-3xl font-extrabold text-white font-mono my-1 block">12 Sessions</span>
              <span className="text-[10px] text-emerald-400">+3 this week</span>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-mono block">Average Score Improvement</span>
              <span className="text-3xl font-extrabold text-emerald-400 font-mono my-1 block">+18 Points</span>
              <span className="text-[10px] text-slate-400">72% → 90%</span>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-center">
              <span className="text-xs text-slate-400 font-mono block">Filler Words Reduced</span>
              <span className="text-3xl font-extrabold text-blue-400 font-mono my-1 block">-65%</span>
              <span className="text-[10px] text-slate-400">8 fillers/min → 2 fillers/min</span>
            </div>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase font-mono">Recent Session Log</h4>
            <div className="space-y-3">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Session #12 - Senior Systems Architect</span>
                  <span className="text-[10px] text-slate-400">July 21, 2026 • Technical Deep Dive</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                  89/100
                </span>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Session #11 - UN NGO Logistics Lead</span>
                  <span className="text-[10px] text-slate-400">July 18, 2026 • Behavioral STAR</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold">
                  84/100
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: DATABASE SCHEMA & ARCHITECTURE */}
      {activeTab === "DB_SCHEMA" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-400" />
                <span>PostgreSQL & Prisma DDL Schema for Part 9</span>
              </h3>
              <p className="text-xs text-slate-400">
                Production-grade database models supporting scenarios, questions, candidate responses, voice metrics, visual feedback, and memory.
              </p>
            </div>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800">
            <pre className="text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed">
{`// =============================================================
// PART 9: AI INTERVIEW COACH & VIRTUAL RECRUITMENT ASSISTANT
// =============================================================

model InterviewScenario {
  id                  String               @id @default(uuid())
  userId              String
  targetRole          String
  companyName         String
  interviewType       InterviewType        @default(TECHNICAL)
  experienceLevel     ExperienceLevel      @default(SENIOR)
  personaName         String
  personaTitle        String
  companyContext      String
  interviewStage      String
  createdAt           DateTime             @default(now())

  sessions            InterviewSession[]
  questions           InterviewQuestion[]

  @@map("interview_scenarios")
}

model InterviewSession {
  id                  String               @id @default(uuid())
  scenarioId          String
  userId              String
  startedAt           DateTime             @default(now())
  completedAt         DateTime?
  overallScore        Float?
  status              SessionStatus        @default(IN_PROGRESS)

  scenario            InterviewScenario    @relation(fields: [scenarioId], references: [id], onDelete: Cascade)
  answers             CandidateAnswer[]
  reports             InterviewReport[]

  @@map("interview_sessions")
}

model InterviewQuestion {
  id                  String               @id @default(uuid())
  scenarioId          String
  questionText        String
  difficulty          QuestionDifficulty   @default(INTERMEDIATE)
  category            QuestionCategory     @default(TECHNICAL_CORE)
  expectedKeyPoints   String[]
  createdAt           DateTime             @default(now())

  scenario            InterviewScenario    @relation(fields: [scenarioId], references: [id], onDelete: Cascade)
  answers             CandidateAnswer[]

  @@map("interview_questions")
}

model CandidateAnswer {
  id                  String               @id @default(uuid())
  sessionId           String
  questionId          String
  rawAnswerText       String
  overallScore        Float
  contentQualityScore Float
  accuracyScore       Float
  relevanceScore      Float
  starSituationNote   String?
  starTaskNote        String?
  starActionNote      String?
  starResultNote      String?
  suggestedAnswer     String?
  createdAt           DateTime             @default(now())

  session             InterviewSession     @relation(fields: [sessionId], references: [id], onDelete: Cascade)
  question            InterviewQuestion    @relation(fields: [questionId], references: [id], onDelete: Cascade)
  voiceAnalytics      VoiceAnalytics?
  videoAnalytics      VideoAnalytics?

  @@map("candidate_answers")
}

model VoiceAnalytics {
  id                  String               @id @default(uuid())
  answerId            String               @unique
  speakingSpeedWpm    Int
  clarityScore        Float
  confidenceScore     Float
  fillerWordsCount    Int
  pauseAnalysis       String

  answer              CandidateAnswer      @relation(fields: [answerId], references: [id], onDelete: Cascade)

  @@map("voice_analytics")
}

model VideoAnalytics {
  id                  String               @id @default(uuid())
  answerId            String               @unique
  eyeContactScore     Float
  postureScore        Float
  expressionClarity   String

  answer              CandidateAnswer      @relation(fields: [answerId], references: [id], onDelete: Cascade)

  @@map("video_analytics")
}

model InterviewReport {
  id                  String               @id @default(uuid())
  sessionId           String
  overallScore        Float
  readinessLevel      String
  topStrengths        String[]
  criticalWeaknesses  String[]
  actionPlanJson      Json
  createdAt           DateTime             @default(now())

  session             InterviewSession     @relation(fields: [sessionId], references: [id], onDelete: Cascade)

  @@map("interview_reports")
}

enum InterviewType {
  HR
  TECHNICAL
  BEHAVIORAL
  EXECUTIVE
  INTERNATIONAL_UN
}

enum ExperienceLevel {
  ENTRY
  MID
  SENIOR
  LEAD
  EXECUTIVE
}

enum SessionStatus {
  IN_PROGRESS
  COMPLETED
  ABANDONED
}

enum QuestionDifficulty {
  BEGINNER
  INTERMEDIATE
  ADVANCED
}

enum QuestionCategory {
  TECHNICAL_CORE
  BEHAVIORAL_STAR
  SYSTEM_DESIGN
  LEADERSHIP
  CULTURE_FIT
}`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

