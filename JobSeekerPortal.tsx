import React, { useState } from "react";
import { MOCK_JOBS, MOCK_CANDIDATE } from "../../data/mockData";
import { JobVacancy, CandidateProfile } from "../../types";
import {
  FileText,
  Sparkles,
  Bot,
  Search,
  CheckCircle2,
  Briefcase,
  MapPin,
  Send,
  User,
  Zap,
  Award
} from "lucide-react";

export const JobSeekerPortal: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<"search" | "resume-ai" | "interview-ai" | "applications">("search");
  const [selectedJob, setSelectedJob] = useState<JobVacancy>(MOCK_JOBS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  // AI Resume State
  const [resumeRole, setResumeRole] = useState("Full Stack AI Engineer");
  const [rawResumeText, setRawResumeText] = useState(MOCK_CANDIDATE.resumeText);
  const [aiOptimizedData, setAiOptimizedData] = useState<any>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);

  // AI Interview State
  const [interviewRole, setInterviewRole] = useState("Senior AI & Machine Learning Engineer");
  const [currentQuestion, setCurrentQuestion] = useState("How do you evaluate and prevent hallucination in Gemini large language models?");
  const [userAnswer, setUserAnswer] = useState("");
  const [interviewFeedback, setInterviewFeedback] = useState<any>(null);
  const [isEvaluatingInterview, setIsEvaluatingInterview] = useState(false);

  const filteredJobs = MOCK_JOBS.filter(
    (j) =>
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.skillsRequired.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      j.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOptimizeResume = async () => {
    setIsOptimizing(true);
    setAiOptimizedData(null);
    try {
      const res = await fetch("/api/ai/resume-optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawResume: rawResumeText,
          targetRole: resumeRole,
          targetCountry: "Afghanistan / Global"
        })
      });
      const data = await res.json();
      setAiOptimizedData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleEvaluateInterview = async () => {
    if (!userAnswer.trim()) return;
    setIsEvaluatingInterview(true);
    setInterviewFeedback(null);
    try {
      const res = await fetch("/api/ai/interview-coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: interviewRole,
          question: currentQuestion,
          userResponse: userAnswer
        })
      });
      const data = await res.json();
      setInterviewFeedback(data);
      if (data.nextQuestion) {
        setCurrentQuestion(data.nextQuestion);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluatingInterview(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Subnav */}
      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-400" />
            Job Seeker Career Ecosystem
          </h2>
          <p className="text-xs text-slate-400">Search vacancies, generate AI resumes, and train with your personalized AI interview coach.</p>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveSubTab("search")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeSubTab === "search" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Explore Jobs
          </button>
          <button
            onClick={() => setActiveSubTab("resume-ai")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeSubTab === "resume-ai" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            AI Resume Builder
          </button>
          <button
            onClick={() => setActiveSubTab("interview-ai")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeSubTab === "interview-ai" ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            AI Interview Coach
          </button>
        </div>
      </div>

      {/* Subtab 1: Explore Jobs */}
      {activeSubTab === "search" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jobs, skills, locations (e.g. Kabul, React)..."
                className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-3">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedJob.id === job.id
                      ? "bg-slate-800/90 border-indigo-500 shadow-lg"
                      : "bg-slate-900 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-indigo-400">{job.companyName}</span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                      Match: {job.featuredAiScore}%
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white mt-1">{job.title}</h3>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {job.location}
                    </span>
                    <span>• {job.salaryRange}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
            <div className="flex items-start justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono text-indigo-400">{selectedJob.companyName}</span>
                <h3 className="text-xl font-bold text-white mt-1">{selectedJob.title}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {selectedJob.location}
                  </span>
                  <span>• {selectedJob.jobType}</span>
                  <span className="text-emerald-400 font-semibold">{selectedJob.salaryRange}</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 block">AI Match Score</span>
                <span className="text-xl font-bold font-mono text-emerald-400">{selectedJob.featuredAiScore}%</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Required Skills Inventory</h4>
              <div className="flex flex-wrap gap-2">
                {selectedJob.skillsRequired.map((skill, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Job Description & Responsibilities</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedJob.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">{selectedJob.applicantsCount} candidates applied</span>
              <button
                onClick={() => alert(`Applied to ${selectedJob.title}! Your profile & AI score was submitted.`)}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-900/30 transition-all"
              >
                Apply with One-Click AI Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtab 2: AI Resume Builder */}
      {activeSubTab === "resume-ai" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              AI Resume Input & Target Role
            </h3>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Target Professional Role</label>
              <input
                type="text"
                value={resumeRole}
                onChange={(e) => setResumeRole(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Raw Resume Experience Text</label>
              <textarea
                rows={8}
                value={rawResumeText}
                onChange={(e) => setRawResumeText(e.target.value)}
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
              ></textarea>
            </div>

            <button
              onClick={handleOptimizeResume}
              disabled={isOptimizing}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-all disabled:opacity-50"
            >
              {isOptimizing ? "Optimizing with Gemini..." : "Generate AI Optimized Resume"}
            </button>
          </div>

          <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white">Gemini AI Optimized Resume Output</h3>

            {aiOptimizedData ? (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs font-mono text-emerald-400 block mb-1">AI Executive Summary</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{aiOptimizedData.optimizedSummary}</p>
                </div>

                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase block mb-2">High-Impact Bullet Accomplishments</span>
                  <ul className="space-y-2">
                    {aiOptimizedData.suggestedBullets?.map((bullet: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between p-4 bg-emerald-950/30 border border-emerald-500/30 rounded-xl">
                  <div>
                    <span className="text-xs text-slate-400 block">Estimated ATS Score</span>
                    <span className="text-xl font-bold font-mono text-emerald-400">{aiOptimizedData.matchScoreEstimate}%</span>
                  </div>
                  <button className="px-4 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-lg">
                    Export Standardized PDF
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 text-slate-500 text-xs">
                Click 'Generate AI Optimized Resume' to process input with Gemini 2.5 Flash
              </div>
            )}
          </div>
        </div>
      )}

      {/* Subtab 3: AI Interview Coach */}
      {activeSubTab === "interview-ai" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-400" />
                Interactive AI Interview Simulator
              </h3>
              <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2 py-0.5 rounded border border-purple-800">
                STAR Method Mode
              </span>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Target Interview Role</label>
              <input
                type="text"
                value={interviewRole}
                onChange={(e) => setInterviewRole(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
              />
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
              <span className="text-[11px] font-mono text-purple-400 uppercase block">AI Question</span>
              <p className="text-sm font-semibold text-white">{currentQuestion}</p>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Your Answer Response (Use STAR Structure)</label>
              <textarea
                rows={6}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Explain the situation, your task, actions taken, and measurable results..."
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 font-sans"
              ></textarea>
            </div>

            <button
              onClick={handleEvaluateInterview}
              disabled={isEvaluatingInterview || !userAnswer.trim()}
              className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-lg shadow-purple-900/30 transition-all disabled:opacity-50"
            >
              {isEvaluatingInterview ? "Evaluating Answer..." : "Submit Answer to AI Coach"}
            </button>
          </div>

          <div className="lg:col-span-6 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white">AI Coach Feedback & Analysis</h3>

            {interviewFeedback ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between p-4 bg-purple-950/30 border border-purple-500/30 rounded-xl">
                  <span className="text-xs font-semibold text-purple-300">Answer Clarity Score</span>
                  <span className="text-xl font-bold font-mono text-purple-400">{interviewFeedback.feedbackScore} / 100</span>
                </div>

                <div>
                  <span className="text-xs font-mono text-emerald-400 block mb-1">Strengths Highlighted</span>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {interviewFeedback.strengths?.map((s: string, i: number) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-xs font-mono text-amber-400 block mb-1">Areas for Improvement</span>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {interviewFeedback.improvements?.map((imp: string, i: number) => (
                      <li key={i}>• {imp}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-xs font-mono text-indigo-400 block mb-1">Model Answer Suggestion</span>
                  <p className="text-xs text-slate-300 italic">{interviewFeedback.suggestedAnswer}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 text-slate-500 text-xs">
                Submit an answer to receive STAR method feedback from Gemini AI
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
