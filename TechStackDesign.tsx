import React from "react";
import { TECH_STACK_ITEMS, KARYAB_METADATA } from "../../data/architectureDocs";
import { Cpu, Check, X, Shield, Server, Zap, Database, Globe } from "lucide-react";

import { Language } from "../../data/translations";

interface TechStackDesignProps {
  language?: Language;
}

export const TechStackDesign: React.FC<TechStackDesignProps> = ({ language = "en" }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 2: TECHNOLOGY STACK DESIGN & EVALUATION
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          Enterprise Technology Stack & Competitor Comparison Matrix
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Detailed architectural evaluation selecting high-throughput, type-safe, and fault-tolerant frameworks. Designed to position Karyab AI as the dominant AI recruitment ecosystem competing directly with LinkedIn, Indeed, Bayt, and Glassdoor.
        </p>
      </div>

      {/* Tech Stack Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TECH_STACK_ITEMS.map((item, index) => (
          <div key={index} className="bg-slate-900 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-800">
                  {item.category}
                </span>
                <span className="text-xs text-slate-500 font-mono">{item.selectedVersion}</span>
              </div>

              <h3 className="text-lg font-bold text-white">{item.technology}</h3>

              <div>
                <span className="text-[11px] font-mono text-slate-400 uppercase block mb-1">Ecosystem Role</span>
                <p className="text-xs text-slate-300 leading-relaxed">{item.roleInKaryab}</p>
              </div>

              <div>
                <span className="text-[11px] font-mono text-slate-400 uppercase block mb-1">Architectural Justification</span>
                <p className="text-xs text-slate-400 leading-relaxed">{item.justification}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-800/80">
              <span className="text-[11px] font-mono text-indigo-400 uppercase block mb-1">Competitor Advantage</span>
              <p className="text-[11px] text-slate-300 italic">{item.competitorComparison}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Competitor Capabilities Comparison Table */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <h3 className="text-lg font-bold text-white mb-2">Ecosystem Capabilities vs Global Recruitment Platforms</h3>
        <p className="text-xs text-slate-400 mb-6">Comparative evaluation highlighting Karyab AI's localized AI processing, instant vector match scoring, and multi-currency/NGO support.</p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono">
                <th className="p-3">Platform Capability</th>
                <th className="p-3 text-emerald-400 font-bold">Karyab AI (کاریاب)</th>
                <th className="p-3 text-slate-300">LinkedIn Jobs</th>
                <th className="p-3 text-slate-300">Indeed</th>
                <th className="p-3 text-slate-300">Bayt</th>
                <th className="p-3 text-slate-300">Glassdoor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr className="hover:bg-slate-800/30">
                <td className="p-3 font-medium text-white">AI Resume Optimization (Gemini)</td>
                <td className="p-3 text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" /> Instant ATS Synthesis
                </td>
                <td className="p-3 text-slate-400">Basic AI (Premium)</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> No</td>
                <td className="p-3 text-slate-400">Basic CV Builder</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> No</td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-3 font-medium text-white">Multidimensional Vector Match Ranking</td>
                <td className="p-3 text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" /> Vector Embeddings (Sub-250ms)
                </td>
                <td className="p-3 text-slate-400">Proprietary Recruiter AI</td>
                <td className="p-3 text-slate-400">Keyword Indexing</td>
                <td className="p-3 text-slate-400">Keyword Search</td>
                <td className="p-3 text-slate-500">Reviews Focus</td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-3 font-medium text-white">Interactive AI Mock Interview Coach</td>
                <td className="p-3 text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" /> Voice & Text Feedback
                </td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> Static Prep Articles</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> No</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> No</td>
                <td className="p-3 text-slate-400">Community Questions</td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-3 font-medium text-white">Localization (Dari, Pashto, English)</td>
                <td className="p-3 text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" /> Full Native Support
                </td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> English/Arabic Only</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> Limited Regional</td>
                <td className="p-3 text-slate-400">Arabic & English</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> No</td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-3 font-medium text-white">NGO & Government Verification Tier</td>
                <td className="p-3 text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-4 h-4" /> Dedicated NGO Portal
                </td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> Enterprise Paid Only</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> Commercial</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> Commercial</td>
                <td className="p-3 text-slate-500"><X className="w-4 h-4 text-rose-500 inline" /> Commercial</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
