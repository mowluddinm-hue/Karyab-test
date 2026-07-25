import React from "react";
import { NavigationTab } from "../../types";
import { Language, TRANSLATIONS } from "../../data/translations";
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Bot,
  Briefcase,
  FileText,
  Building2,
  TrendingUp,
  UserCircle2,
  Target,
  CheckCircle2,
  ShieldCheck
} from "lucide-react";

interface LandingPageProps {
  setActiveTab: (tab: NavigationTab) => void;
  language: Language;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setActiveTab, language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-20 sm:space-y-28" dir={isRtl ? "rtl" : "ltr"}>
      {/* ============================================================ */}
      {/* HERO                                                          */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden rounded-3xl bg-brand-950 border border-brand-800 p-8 sm:p-12 lg:p-20 text-center">
        {/* Ambient background layers */}
        <div className="absolute inset-0 bg-grid-faint opacity-60 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] bg-gold-500/10 rounded-full blur-3xl pointer-events-none animate-driftSlow" />
        <div className="absolute -bottom-24 -left-24 w-[28rem] h-[28rem] bg-brand-500/20 rounded-full blur-3xl pointer-events-none animate-driftSlowReverse" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-950 pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-7 relative z-10">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-gold-300 text-xs font-semibold tracking-wide animate-riseIn"
            style={{ animationDelay: "0ms" }}
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>KARYAB AI • {t.platformSubtitle}</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] animate-riseIn"
            style={{ animationDelay: "80ms" }}
          >
            {t.tagline}
          </h1>

          <p
            className="text-slate-300 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed animate-riseIn"
            style={{ animationDelay: "160ms" }}
          >
            {t.heroDesc}
          </p>

          <div
            className="flex flex-wrap items-center justify-center gap-4 pt-4 animate-riseIn"
            style={{ animationDelay: "240ms" }}
          >
            <button
              onClick={() => setActiveTab("job-search")}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-brand-950 font-bold text-sm shadow-xl shadow-gold-900/30 flex items-center gap-2 group transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>{t.exploreJobs}</span>
              <ArrowIcon className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setActiveTab("resume-builder")}
              className="px-7 py-3.5 rounded-2xl glass-panel hover:bg-white/10 text-white font-semibold text-sm flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              <FileText className="w-4 h-4 text-gold-400" />
              <span>{t.navResume}</span>
            </button>
          </div>

          {/* Quick Stats Bar */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 mt-6 border-t border-white/10 text-center animate-riseIn"
            style={{ animationDelay: "320ms" }}
          >
            <div>
              <span className="text-2xl sm:text-3xl font-bold font-mono text-white block">{t.statsSeekers}</span>
              <span className="text-xs text-slate-400">{t.globalCandidates || "Global Candidates"}</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-bold font-mono text-gold-400 block">{t.statsJobs}</span>
              <span className="text-xs text-slate-400">{t.verifiedVacancies || "Verified Vacancies"}</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-bold font-mono text-brand-400 block">{t.statsNGOs}</span>
              <span className="text-xs text-slate-400">{t.ngoPartners || "NGO & Org Partners"}</span>
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-bold font-mono text-white block">{t.statsMatchRate}</span>
              <span className="text-xs text-slate-400">{t.vectorAiAccuracy || "Vector AI Accuracy"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* HOW IT WORKS                                                  */}
      {/* ============================================================ */}
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-semibold text-gold-600 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/30">
            {t.howItWorksLabel}
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            {t.howItWorksTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
            {t.howItWorksDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {[
            { icon: UserCircle2, title: t.step1Title, desc: t.step1Desc, num: "01" },
            { icon: Target, title: t.step2Title, desc: t.step2Desc, num: "02" },
            { icon: CheckCircle2, title: t.step3Title, desc: t.step3Desc, num: "03" }
          ].map((step, i) => (
            <div
              key={i}
              className="relative bg-slate-900 rounded-2xl p-7 border border-slate-800 hover:border-gold-500/40 transition-all group"
            >
              <span className="absolute top-5 rtl:left-5 ltr:right-5 text-4xl font-black text-white/5 group-hover:text-gold-500/10 transition-colors select-none">
                {step.num}
              </span>
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-400 flex items-center justify-center mb-5">
                <step.icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* AI CAPABILITIES SHOWCASE GRID                                 */}
      {/* ============================================================ */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-semibold text-gold-600 bg-gold-500/10 px-3 py-1 rounded-full border border-gold-500/30">
            {t.enterpriseAiServices || "ENTERPRISE AI SERVICES"}
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white">
            {t.poweredByGemini || "Powered by Next-Gen Gemini 2.5 Intelligence"}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {t.accelerateCareerDesc || "Accelerate your career journey or scale your organization with four core AI modules."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { tab: "resume-builder", icon: FileText, title: t.aiResumeBuilder, desc: t.aiResumeBuilderDesc, cta: t.buildResume, accent: "gold" },
            { tab: "career-advisor", icon: TrendingUp, title: t.aiCareerAdvisor, desc: t.aiCareerAdvisorDesc, cta: t.planCareer, accent: "brand" },
            { tab: "interview-coach", icon: Bot, title: t.aiInterviewCoach, desc: t.aiInterviewCoachDesc, cta: t.practiceInterview, accent: "gold" },
            { tab: "employer-dashboard", icon: Building2, title: t.employerAiPortal, desc: t.employerAiPortalDesc, cta: t.recruitTalent, accent: "brand" }
          ].map((card, i) => (
            <div
              key={i}
              onClick={() => setActiveTab(card.tab as NavigationTab)}
              className="relative bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-gold-500/40 hover:-translate-y-1 cursor-pointer transition-all duration-300 space-y-4 group overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-gold-500/5 rounded-full blur-2xl group-hover:bg-gold-500/10 transition-colors" />
              <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
                card.accent === "gold" ? "bg-gold-500/10 text-gold-400" : "bg-brand-500/20 text-brand-400"
              }`}>
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="relative text-base font-bold text-white">{card.title}</h3>
              <p className="relative text-xs text-slate-400 leading-relaxed">{card.desc}</p>
              <span className={`relative text-xs font-semibold flex items-center gap-1 ${
                card.accent === "gold" ? "text-gold-400" : "text-brand-400"
              }`}>
                {card.cta} <ArrowIcon className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* TRUST / VERIFICATION                                          */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 to-brand-950 border border-brand-800 p-8 sm:p-12">
        <div className="absolute inset-0 bg-grid-faint opacity-40 pointer-events-none" />
        <div className="relative flex flex-col md:flex-row items-center gap-8 max-w-4xl mx-auto text-center md:text-start">
          <div className="w-16 h-16 shrink-0 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
            <ShieldCheck className="w-8 h-8 text-gold-400" />
          </div>
          <div>
            <span className="text-xs font-mono font-semibold text-gold-400 uppercase tracking-wider">
              {t.trustLabel}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-2">{t.trustTitle}</h2>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">{t.trustDesc}</p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FINAL CTA                                                     */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 p-8 sm:p-14 text-center">
        <div className="absolute inset-0 bg-grid-faint opacity-20 pointer-events-none" />
        <div className="relative max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-950">{t.finalCtaTitle}</h2>
          <p className="text-sm sm:text-base text-brand-900/80">{t.finalCtaDesc}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setActiveTab("profile-portfolio")}
              className="px-6 py-3 rounded-2xl bg-brand-950 hover:bg-brand-900 text-white font-bold text-sm shadow-lg flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              <UserCircle2 className="w-4 h-4" />
              {t.finalCtaSeeker}
            </button>
            <button
              onClick={() => setActiveTab("employer-dashboard")}
              className="px-6 py-3 rounded-2xl bg-white/90 hover:bg-white text-brand-950 font-bold text-sm shadow-lg flex items-center gap-2 transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              <Briefcase className="w-4 h-4" />
              {t.finalCtaEmployer}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
