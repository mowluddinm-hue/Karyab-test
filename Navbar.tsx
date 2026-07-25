import React from "react";
import { NavigationTab } from "../types";
import { KARYAB_METADATA } from "../data/architectureDocs";
import { Language, TRANSLATIONS, formatLangNumber } from "../data/translations";
import {
  Home,
  Search,
  User,
  FileText,
  TrendingUp,
  Bot,
  Briefcase,
  Activity,
  Layers,
  Cpu,
  Sparkles,
  ShieldCheck,
  Award,
  Globe
} from "lucide-react";

interface NavbarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  language,
  setLanguage
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const isArchTab = [
    "arch-blueprint",
    "tech-stack",
    "microservices",
    "database",
    "apis",
    "ai-engine",
    "security",
    "performance",
    "deployment",
    "scalability"
  ].includes(activeTab);

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-xl">
      {/* Top Banner: Founder & Mission Branding */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 px-4 py-1.5 text-xs border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="font-bold text-emerald-400 tracking-wider flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            {t.platformName}
          </span>
          <span className="text-slate-400 hidden sm:inline">|</span>
          <span className="text-slate-300 hidden sm:inline">
            {t.founderLabel}: <strong className="text-slate-100">{KARYAB_METADATA.founder}</strong> ({KARYAB_METADATA.country})
          </span>
        </div>

        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[11px] font-mono">
            Gemini 2.5 Flash Engine
          </span>
          <div className="flex items-center bg-slate-800 rounded p-0.5 text-[11px]">
            <button
              onClick={() => setLanguage("en")}
              className={`px-2 py-0.5 rounded ${language === "en" ? "bg-emerald-600 text-white font-medium" : "text-slate-400 hover:text-slate-200"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage("fa")}
              className={`px-2 py-0.5 rounded ${language === "fa" ? "bg-emerald-600 text-white font-medium" : "text-slate-400 hover:text-slate-200"}`}
            >
              دری / فارسی
            </button>
            <button
              onClick={() => setLanguage("ps")}
              className={`px-2 py-0.5 rounded ${language === "ps" ? "bg-emerald-600 text-white font-medium" : "text-slate-400 hover:text-slate-200"}`}
            >
              پښتو
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer" onClick={() => setActiveTab("landing")}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-emerald-900/30">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                {t.platformName}
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                  {formatLangNumber(2026, language)}
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400">{t.platformSubtitle}</p>
          </div>
        </div>

        {/* Primary Navigation Bar */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 overflow-x-auto max-w-full text-xs">
          <button
            onClick={() => setActiveTab("landing")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "landing"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            {t.navLanding}
          </button>

          <button
            onClick={() => setActiveTab("job-search")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "job-search"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            {t.navJobs}
          </button>

          <button
            onClick={() => setActiveTab("user-dashboard")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "user-dashboard"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            {t.navDashboard}
          </button>

          <button
            onClick={() => setActiveTab("profile-portfolio")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "profile-portfolio"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            {t.navProfile}
          </button>

          <button
            onClick={() => setActiveTab("resume-builder")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "resume-builder"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            {t.navResume}
          </button>

          <button
            onClick={() => setActiveTab("cover-letter")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "cover-letter"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {t.navCoverLetter}
          </button>

          <button
            onClick={() => setActiveTab("ai-job-matching")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "ai-job-matching"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Cpu className="w-3.5 h-3.5 text-emerald-300" />
            {t.navJobMatch || "تطبیق هوشمند AI"}
          </button>

          <button
            onClick={() => setActiveTab("ai-job-aggregation")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "ai-job-aggregation"
                ? "bg-cyan-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-cyan-300" />
            {t.navJobAggregator || "تجميع‌کننده AI"}
          </button>

          <button
            onClick={() => setActiveTab("career-advisor")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "career-advisor"
                ? "bg-purple-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            {t.navCareer}
          </button>

          <button
            onClick={() => setActiveTab("interview-coach")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "interview-coach"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            {t.navInterview}
          </button>

          <button
            onClick={() => setActiveTab("employer-dashboard")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "employer-dashboard"
                ? "bg-blue-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            {t.navEmployer}
          </button>

          <button
            onClick={() => setActiveTab("admin-soc")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "admin-soc"
                ? "bg-rose-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            {t.navAdmin}
          </button>

          <button
            onClick={() => setActiveTab("identity-auth")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "identity-auth"
                ? "bg-emerald-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.navAuth}
          </button>

          <button
            onClick={() => setActiveTab("ai-sandbox")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === "ai-sandbox"
                ? "bg-purple-600 text-white shadow-md"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            {t.navSandbox}
          </button>

          <button
            onClick={() => setActiveTab("arch-blueprint")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
              isArchTab
                ? "bg-slate-700 text-emerald-400 font-bold shadow-md border border-emerald-500/30"
                : "text-slate-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {t.navArch}
          </button>
        </div>
      </div>

      {/* Sub-bar for Architecture Blueprint Sections */}
      {isArchTab && (
        <div className="bg-slate-950/90 border-t border-slate-800/80 px-4 py-2 overflow-x-auto text-xs scrollbar-none">
          <div className="max-w-7xl mx-auto flex items-center gap-2 text-slate-400 font-mono">
            <span className="text-emerald-400 font-semibold uppercase text-[10px] shrink-0 px-2 border-r rtl:border-r-0 rtl:border-l border-slate-800">
              {language === "fa" ? "بخش‌های معماری:" : language === "ps" ? "د معماری برخې:" : "BLUEPRINT SECTIONS:"}
            </span>
            <button
              onClick={() => setActiveTab("arch-blueprint")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "arch-blueprint" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۱. نمای کلی" : language === "ps" ? "۱. عمومي پېژندنه" : "1. Overview"}
            </button>
            <button
              onClick={() => setActiveTab("tech-stack")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "tech-stack" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۲. فناوری‌ها" : language === "ps" ? "۲. ټکنالوژي" : "2. Tech Stack"}
            </button>
            <button
              onClick={() => setActiveTab("microservices")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "microservices" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۳. میکروپایگاه‌ها" : language === "ps" ? "۳. مایکرو سرویسونه" : "3. Microservices"}
            </button>
            <button
              onClick={() => setActiveTab("database")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "database" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۴. دیتابیس" : language === "ps" ? "۴. ډیټابیس" : "4. Database"}
            </button>
            <button
              onClick={() => setActiveTab("apis")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "apis" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۵. ای‌پي‌آی‌ها" : language === "ps" ? "۵. APIګانې" : "5. APIs"}
            </button>
            <button
              onClick={() => setActiveTab("ai-engine")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "ai-engine" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۶. موتور AI" : language === "ps" ? "۶. د AI انجن" : "6. AI Engine"}
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "security" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۷. امنیت SOC" : language === "ps" ? "۷. امنیت" : "7. Security SOC"}
            </button>

            <button
              onClick={() => setActiveTab("performance")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "performance" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۸. کارایی" : language === "ps" ? "۸. کارکرد" : "8. Performance"}
            </button>
            <button
              onClick={() => setActiveTab("deployment")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "deployment" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۹. استقرار ابری" : language === "ps" ? "۹. اپلوډ کول" : "9. Cloud CI/CD"}
            </button>
            <button
              onClick={() => setActiveTab("scalability")}
              className={`px-2.5 py-1 rounded-md shrink-0 transition-colors ${activeTab === "scalability" ? "bg-slate-800 text-emerald-400 font-medium border border-emerald-500/30" : "hover:text-slate-200"}`}
            >
              {language === "fa" ? "۱۰. توسعه جهانی" : language === "ps" ? "۱۰. نړيواله پراختیا" : "10. Global Expansion"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
