import React, { useState } from "react";
import { MOCK_CANDIDATE, MOCK_JOBS } from "../../data/mockData";
import { AiMatchResult } from "../../types";
import { Bot, Sliders, CheckCircle2, AlertTriangle, Sparkles, Zap, Target } from "lucide-react";

import { Language, TRANSLATIONS } from "../../data/translations";

interface AiEngineSandboxProps {
  language?: Language;
}

export const AiEngineSandbox: React.FC<AiEngineSandboxProps> = ({ language = "en" }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  const [skillsWeight, setSkillsWeight] = useState(35);
  const [expWeight, setExpWeight] = useState(25);
  const [eduWeight, setEduWeight] = useState(15);
  const [locWeight, setLocWeight] = useState(15);
  const [salaryWeight, setSalaryWeight] = useState(10);

  const [candidateProfileText, setCandidateProfileText] = useState(
    `Skills: React, TypeScript, Node.js, Express, PostgreSQL, Microservices, Docker\nExperience: 6 years Senior Software Architect\nEducation: B.S. Computer Science\nLocation: Kabul, Afghanistan (Remote Available)`
  );

  const [jobDescriptionText, setJobDescriptionText] = useState(
    `Position: Senior AI & Microservices Architect\nRequirements: 5+ years experience, React, Node.js, PostgreSQL, Vector DBs, System Architecture\nLocation: Kabul (Hybrid / Remote)`
  );

  const [matchResult, setMatchResult] = useState<AiMatchResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculateMatch = async () => {
    setIsCalculating(true);
    setMatchResult(null);

    try {
      const res = await fetch("/api/ai/match-candidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateProfile: candidateProfileText,
          jobDescription: jobDescriptionText
        })
      });

      const data = await res.json();
      setMatchResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-mono font-semibold">
          AI MATCHING ENGINE SANDBOX & VECTOR SIMULATOR
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          Interactive Candidate-Job Multidimensional Match Calculator
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Adjust criteria weights and simulate how Karyab AI's vector engine ranks candidate profiles against job posting requirements using Gemini 2.5 embeddings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Slider Weights */}
          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              Criteria Algorithm Weights Distribution
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-300 mb-1 font-mono">
                  <span>Skills Overlap ({skillsWeight}%)</span>
                  <span>Weight: {skillsWeight}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="60"
                  value={skillsWeight}
                  onChange={(e) => setSkillsWeight(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1 font-mono">
                  <span>Experience Alignment ({expWeight}%)</span>
                  <span>Weight: {expWeight}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={expWeight}
                  onChange={(e) => setExpWeight(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1 font-mono">
                  <span>Education & Certifications ({eduWeight}%)</span>
                  <span>Weight: {eduWeight}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="30"
                  value={eduWeight}
                  onChange={(e) => setEduWeight(Number(e.target.value))}
                  className="w-full accent-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Profile & Job Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
              <label className="text-xs font-mono text-slate-400 uppercase block">Candidate Profile Vector</label>
              <textarea
                rows={5}
                value={candidateProfileText}
                onChange={(e) => setCandidateProfileText(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white font-mono"
              ></textarea>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
              <label className="text-xs font-mono text-slate-400 uppercase block">Job Vacancy Specification</label>
              <textarea
                rows={5}
                value={jobDescriptionText}
                onChange={(e) => setJobDescriptionText(e.target.value)}
                className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white font-mono"
              ></textarea>
            </div>
          </div>

          <button
            onClick={handleCalculateMatch}
            disabled={isCalculating}
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-900/30 transition-all disabled:opacity-50"
          >
            {isCalculating ? "Calculating Vector Similarity..." : "Calculate Multidimensional Match Score"}
          </button>
        </div>

        {/* Right Match Output */}
        <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white">AI Candidate-Job Suitability Matrix</h3>

          {matchResult ? (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-purple-950/40 p-5 rounded-2xl border border-purple-500/30 text-center">
                <span className="text-xs text-slate-400 block font-mono">Overall Suitability Index</span>
                <span className="text-4xl font-extrabold text-purple-400 font-mono my-1 block">
                  {matchResult.overallScore}%
                </span>
                <span className="text-xs text-emerald-400 font-medium block">{matchResult.aiRecommendation}</span>
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 uppercase block mb-2">Category Breakdown</span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                    <span className="text-slate-400">Skills Match</span>
                    <span className="text-emerald-400 font-bold">{matchResult.breakdown?.skillsMatch}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                    <span className="text-slate-400">Experience Match</span>
                    <span className="text-purple-400 font-bold">{matchResult.breakdown?.experienceMatch}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950 rounded-lg">
                    <span className="text-slate-400">Education Fit</span>
                    <span className="text-blue-400 font-bold">{matchResult.breakdown?.educationMatch}%</span>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-xs font-mono text-emerald-400 uppercase block mb-1">Key Match Highlights</span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {matchResult.matchingHighlights?.map((h, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-500 text-xs">
              Click 'Calculate Multidimensional Match Score' to compute candidate-job suitability
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
