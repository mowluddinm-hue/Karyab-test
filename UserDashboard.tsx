import React from "react";
import { NavigationTab } from "../../types";
import { MOCK_CANDIDATE, MOCK_JOBS } from "../../data/mockData";
import { Language, TRANSLATIONS, formatLangNumber } from "../../data/translations";
import {
  FileText,
  TrendingUp,
  Bot,
  Sparkles
} from "lucide-react";

interface UserDashboardProps {
  setActiveTab: (tab: NavigationTab) => void;
  language: Language;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ setActiveTab, language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";

  return (
    <div className="space-y-8 animate-fadeIn" dir={isRtl ? "rtl" : "ltr"}>
      {/* Profile Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-emerald-900/40">
            AR
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold text-white">{MOCK_CANDIDATE.fullName}</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium">
                {language === "fa" ? "کاندیدای تایید شده" : language === "ps" ? "تایید شوی کاندید" : "Verified Candidate"}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">{MOCK_CANDIDATE.headline} • {MOCK_CANDIDATE.location}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab("resume-builder")}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-emerald-900/30 transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>{t.navResume}</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 block font-mono">
            {language === "fa" ? "تکمیل پروفایل" : language === "ps" ? "د پروفایل پروسه" : "Profile Completion"}
          </span>
          <span className="text-3xl font-extrabold font-mono text-emerald-400 mt-1 block">
            {formatLangNumber(95, language)}٪
          </span>
          <span className="text-[11px] text-slate-500">
            {language === "fa" ? "تمامی بخش‌های کلیدی کامل است" : language === "ps" ? "ټولې برخې بشپړې دي" : "All key sections complete"}
          </span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 block font-mono">
            {language === "fa" ? "نمره ATS رزومه" : language === "ps" ? "د رزومې ATS نومره" : "ATS Resume Score"}
          </span>
          <span className="text-3xl font-extrabold font-mono text-indigo-400 mt-1 block">
            {formatLangNumber(92, language)} / {formatLangNumber(100, language)}
          </span>
          <span className="text-[11px] text-slate-500">
            {language === "fa" ? "بهینه‌شده برای هوش مصنوعی" : language === "ps" ? "د AI لپاره غوره شوی" : "Optimized for Gemini Flash"}
          </span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 block font-mono">
            {language === "fa" ? "آمادگی مسیر شغلی" : language === "ps" ? "د مسلک چمتووالی" : "Career Readiness Score"}
          </span>
          <span className="text-3xl font-extrabold font-mono text-purple-400 mt-1 block">
            {formatLangNumber(88, language)}٪
          </span>
          <span className="text-[11px] text-slate-500">
            {language === "fa" ? "آماده برای موقعیت‌های ارشد" : language === "ps" ? "د لوړو دندو لپاره چمتو" : "Ready for Senior Roles"}
          </span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 block font-mono">{t.applications}</span>
          <span className="text-3xl font-extrabold font-mono text-amber-400 mt-1 block">
            {formatLangNumber(MOCK_CANDIDATE.applicationsSubmitted, language)}
          </span>
          <span className="text-[11px] text-slate-500">
            {formatLangNumber(2, language)} {language === "fa" ? "در مرحله مصاحبه" : language === "ps" ? "د مرکې په حال کې" : "In Interview Pipeline"}
          </span>
        </div>
      </div>

      {/* AI Recommendations & Quick Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Matching Jobs */}
        <div className="lg:col-span-8 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              {language === "fa" ? "فرصت‌های شغلی پیشنهادی هوش مصنوعی" : language === "ps" ? "د AI وړاندیز شوې دندې" : "AI Recommended Vacancies"}
            </h3>
            <button onClick={() => setActiveTab("job-search")} className="text-xs text-emerald-400 hover:underline">
              {t.all}
            </button>
          </div>

          <div className="space-y-3">
            {MOCK_JOBS.slice(0, 3).map((job) => (
              <div key={job.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{job.title}</h4>
                    <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                      {formatLangNumber(job.featuredAiScore || 85, language)}٪ {t.matchScore}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{job.companyName} • {job.location}</p>
                </div>

                <button
                  onClick={() => setActiveTab("job-search")}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                >
                  {t.applyNow}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick AI Tools Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <div
            onClick={() => setActiveTab("cover-letter")}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 cursor-pointer transition-all space-y-2"
          >
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-400" />
              {t.aiCoverLetterGenerator}
            </h4>
            <p className="text-xs text-slate-400">{t.aiCoverLetterDesc}</p>
          </div>

          <div
            onClick={() => setActiveTab("career-advisor")}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/50 cursor-pointer transition-all space-y-2"
          >
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              {t.aiCareerAdvisorTitle}
            </h4>
            <p className="text-xs text-slate-400">{t.aiCareerAdvisorDesc}</p>
          </div>

          <div
            onClick={() => setActiveTab("interview-coach")}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition-all space-y-2"
          >
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Bot className="w-4 h-4 text-emerald-400" />
              {t.aiInterviewCoachTitle}
            </h4>
            <p className="text-xs text-slate-400">{t.aiInterviewCoachDesc}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
