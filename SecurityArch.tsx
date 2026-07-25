import React from "react";
import { ShieldCheck, Lock, Key, EyeOff, FileText, CheckCircle2 } from "lucide-react";

import { Language } from "../../data/translations";

interface SecurityArchProps {
  language?: Language;
}

export const SecurityArch: React.FC<SecurityArchProps> = ({ language = "en" }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 7: ENTERPRISE SECURITY & COMPLIANCE ARCHITECTURE
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          Zero-Trust Security, OAuth2, RBAC & OWASP Protection
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Protects sensitive candidate identities, employer credentials, and financial transactions using end-to-end encryption, multi-tenant RBAC policies, and real-time threat monitoring.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">JWT RS256 & OAuth2 Auth</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Short-lived JWT access tokens signed via asymmetric RS256 keys, paired with secure HTTP-only refresh cookies stored in Redis blacklist registers for instant token revocation.
          </p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
            <Key className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Role-Based Access Control (RBAC)</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Strict row-level and column-level database security policies separating Candidates, Employers, NGOs, and Super Admins to prevent unauthorized data exposure.
          </p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">OWASP Top 10 Mitigation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            WAF protection rules for SQL Injection, Cross-Site Scripting (XSS), CSRF tokens, strict Content Security Policy (CSP) headers, and API rate-limiting buckets.
          </p>
        </div>
      </div>

      {/* RBAC Matrix Table */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <h3 className="text-base font-bold text-white mb-2">Multi-Tenant Role Permission Matrix</h3>
        <p className="text-xs text-slate-400 mb-4">Enforced at the API Gateway and database query layers.</p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-mono">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                <th className="p-3 font-sans font-bold">Resource Action</th>
                <th className="p-3 text-emerald-400">Candidate</th>
                <th className="p-3 text-blue-400">Employer</th>
                <th className="p-3 text-amber-400">NGO Partner</th>
                <th className="p-3 text-rose-400">Super Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="p-3 font-sans font-medium text-white">Generate AI Resume</td>
                <td className="p-3 text-emerald-400 font-bold">ALLOW (Self)</td>
                <td className="p-3 text-slate-500">DENY</td>
                <td className="p-3 text-slate-500">DENY</td>
                <td className="p-3 text-rose-400">AUDIT</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-medium text-white">Post Job Vacancy</td>
                <td className="p-3 text-slate-500">DENY</td>
                <td className="p-3 text-blue-400 font-bold">ALLOW (Quota)</td>
                <td className="p-3 text-amber-400 font-bold">ALLOW (Free Tier)</td>
                <td className="p-3 text-rose-400">ALLOW (All)</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-medium text-white">Access Candidate Contact Details</td>
                <td className="p-3 text-emerald-400">ALLOW (Self)</td>
                <td className="p-3 text-blue-400">ALLOW (Applied)</td>
                <td className="p-3 text-amber-400">ALLOW (Applied)</td>
                <td className="p-3 text-rose-400">AUDIT LOGGED</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-medium text-white">Approve Employer License</td>
                <td className="p-3 text-slate-500">DENY</td>
                <td className="p-3 text-slate-500">DENY</td>
                <td className="p-3 text-slate-500">DENY</td>
                <td className="p-3 text-rose-400 font-bold">ALLOW ONLY</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
