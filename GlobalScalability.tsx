import React from "react";
import { Globe, TrendingUp, Users, DollarSign, Flag, Building2, Layers } from "lucide-react";

import { Language } from "../../data/translations";

interface GlobalScalabilityProps {
  language?: Language;
}

export const GlobalScalability: React.FC<GlobalScalabilityProps> = ({ language = "en" }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 10: GLOBAL EXPANSION & SCALABILITY ROADMAP
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          Scaling Karyab AI to Millions of Users Worldwide
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Strategic expansion roadmap positioned to serve job seekers, multinational corporations, local businesses, and international NGOs across Asia, Europe, and Middle East.
        </p>
      </div>

      {/* Expansion Phases */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              PHASE 1 (Year 1)
            </span>
            <span className="text-xs font-mono text-slate-400">Core Launch</span>
          </div>
          <h3 className="text-lg font-bold text-white">Afghanistan & Regional Foundation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Establish market leadership in Afghanistan across Kabul, Herat, Balkh, Nangarhar, and Kandahar. Secure partnerships with top local employers, universities, and humanitarian NGOs.
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
              PHASE 2 (Year 2)
            </span>
            <span className="text-xs font-mono text-slate-400">Regional Expansion</span>
          </div>
          <h3 className="text-lg font-bold text-white">Central Asia & Middle East</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Expand coverage to UAE, Qatar, Uzbekistan, Tajikistan, Turkey, and Pakistan. Integrate regional mobile payment gateways and multi-currency billing adapters.
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2.5 py-1 rounded border border-purple-800">
              PHASE 3 (Years 3-5)
            </span>
            <span className="text-xs font-mono text-slate-400">Global Leader</span>
          </div>
          <h3 className="text-lg font-bold text-white">Global Emerging Markets</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Scale Karyab AI globally as the premier AI recruitment ecosystem for high-growth developing markets. Support 15+ languages and millions of active job listings.
          </p>
        </div>
      </div>

      {/* Sustainable Monetization Model */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-emerald-400" />
          Enterprise SaaS Monetization & NGO Grant Strategy
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-emerald-400 uppercase font-bold block mb-1">Free for Job Seekers</span>
            <p className="text-slate-400">100% free forever for candidates to create profiles, generate AI resumes, apply to jobs, and practice with the AI interview coach.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-blue-400 uppercase font-bold block mb-1">Employer SaaS Subscriptions</span>
            <p className="text-slate-400">Monthly / annual plans for companies offering unlimited candidate match ranking, featured job listings, and automated recruiter candidate pipelines.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs font-mono text-amber-400 uppercase font-bold block mb-1">NGO & Government Allocation</span>
            <p className="text-slate-400">Verified international NGOs and government public sector initiatives receive free verified posting credits to accelerate youth employment.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
