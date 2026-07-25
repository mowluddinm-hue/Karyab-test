import React from "react";
import { Cpu, ArrowRight, CheckCircle2, Sparkles, Brain, Bot, Target, FileText } from "lucide-react";

import { Language } from "../../data/translations";

interface AiSystemArchProps {
  language?: Language;
}

export const AiSystemArch: React.FC<AiSystemArchProps> = ({ language = "en" }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 6: AI SYSTEM ARCHITECTURE & GEMINI 2.5 PIPELINES
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          Gemini AI Engines, Vector Matcher & Interview Coach
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Karyab AI embeds state-of-the-art Google Gemini 2.5 Flash models and 1536-dimensional vector search to eliminate manual resume screening and power real-time career advancement.
        </p>
      </div>

      {/* Pipeline 1: AI Resume Optimization Flow */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-400" />
          <h3 className="text-lg font-bold text-white">1. AI Resume Optimization Engine Pipeline</h3>
        </div>
        <p className="text-xs text-slate-400">
          Raw Candidate Document → Optical Text Extraction → Gemini 2.5 Prompt Engineering → ATS Metric Calculation → Structured Output
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-emerald-400 block mb-1">STAGE 01</span>
            <h4 className="text-sm font-bold text-white mb-1">Ingestion & Extraction</h4>
            <p className="text-xs text-slate-400">Parses raw PDF/DOCX resumes, strips formatting artifacts, and redacts sensitive PII data.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-emerald-400 block mb-1">STAGE 02</span>
            <h4 className="text-sm font-bold text-white mb-1">Gemini 2.5 Flash Processing</h4>
            <p className="text-xs text-slate-400">Maps candidate skills to international job taxonomy and quantifies key accomplishment bullet points.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-emerald-400 block mb-1">STAGE 03</span>
            <h4 className="text-sm font-bold text-white mb-1">ATS Optimization</h4>
            <p className="text-xs text-slate-400">Calculates keyword density, checks readability scores, and suggests missing high-value technical keywords.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-emerald-400 block mb-1">STAGE 04</span>
            <h4 className="text-sm font-bold text-white mb-1">Multilingual Synthesis</h4>
            <p className="text-xs text-slate-400">Generates clean PDF export in English, Dari, or Pashto with standardized layout formatting.</p>
          </div>
        </div>
      </div>

      {/* Pipeline 2: AI Candidate-Job Vector Matcher */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-bold text-white">2. Multidimensional Vector Matching Algorithm</h3>
        </div>
        <p className="text-xs text-slate-400">
          Combines dense vector similarity scores with weighted rule matrix logic:
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-lg font-bold text-emerald-400 font-mono block">35%</span>
            <span className="text-[11px] text-slate-300 font-medium">Skills Overlap</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-lg font-bold text-purple-400 font-mono block">25%</span>
            <span className="text-[11px] text-slate-300 font-medium">Experience Depth</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-lg font-bold text-blue-400 font-mono block">15%</span>
            <span className="text-[11px] text-slate-300 font-medium">Education & Certs</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-lg font-bold text-amber-400 font-mono block">15%</span>
            <span className="text-[11px] text-slate-300 font-medium">Location / Remote</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-lg font-bold text-rose-400 font-mono block">10%</span>
            <span className="text-[11px] text-slate-300 font-medium">Salary Alignment</span>
          </div>
        </div>
      </div>

      {/* Pipeline 3: Interactive Interview Coach */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-indigo-400" />
          <h3 className="text-lg font-bold text-white">3. AI Interview Prep & STAR Method Evaluator</h3>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          The interview coach generates role-specific technical and behavioral questions. When a user submits an answer via text or voice stream, the engine evaluates speech clarity, technical vocabulary, and structural completeness (Situation, Task, Action, Result).
        </p>
      </div>
    </div>
  );
};
