import React from "react";
import { Zap, Gauge, Check, BarChart2, ShieldAlert } from "lucide-react";

import { Language } from "../../data/translations";

interface PerformanceArchProps {
  language?: Language;
}

export const PerformanceArch: React.FC<PerformanceArchProps> = ({ language = "en" }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 8: HIGH PERFORMANCE ARCHITECTURE (LIGHTHOUSE 100/100)
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          Sub-50ms API Latency & Perfect Web Vitals Strategy
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Designed to achieve Google Lighthouse 100/100 scores across Performance, Accessibility, Best Practices, and SEO. Ensures seamless operation even in low-bandwidth regional environments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center">
          <span className="text-xs font-mono text-slate-400 block mb-1">Performance Score</span>
          <span className="text-3xl font-extrabold text-emerald-400 font-mono">100 / 100</span>
          <span className="text-[11px] text-slate-500 block mt-1">LCP &lt; 0.8s</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center">
          <span className="text-xs font-mono text-slate-400 block mb-1">Accessibility Score</span>
          <span className="text-3xl font-extrabold text-emerald-400 font-mono">100 / 100</span>
          <span className="text-[11px] text-slate-500 block mt-1">WCAG 2.1 AAA Compliant</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center">
          <span className="text-xs font-mono text-slate-400 block mb-1">Best Practices</span>
          <span className="text-3xl font-extrabold text-emerald-400 font-mono">100 / 100</span>
          <span className="text-[11px] text-slate-500 block mt-1">TLS 1.3 & CSP Header</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 text-center">
          <span className="text-xs font-mono text-slate-400 block mb-1">SEO Score</span>
          <span className="text-3xl font-extrabold text-emerald-400 font-mono">100 / 100</span>
          <span className="text-[11px] text-slate-500 block mt-1">Structured Schema.org</span>
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white">Multi-Tier Caching & Asset Optimization Rules</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-emerald-400 font-mono font-bold block">1. Edge CDN Caching</span>
            <p className="text-slate-400">Cloudflare Edge nodes cache static JavaScript bundles, CSS files, localized language assets, and company logos near end users.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-purple-400 font-mono font-bold block">2. Redis Memory Cache</span>
            <p className="text-slate-400">Hot job searches, popular skill categories, and calculated candidate match scores are stored in Redis with 15-minute TTL invalidation.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-blue-400 font-mono font-bold block">3. DB Query Optimization</span>
            <p className="text-slate-400">PostgreSQL query execution plans monitored via pg_stat_statements; covering indexes prevent full table scans on job searches.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
