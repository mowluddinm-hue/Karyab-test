import React, { useState, useEffect } from "react";
import { NavigationTab } from "./types";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./components/pages/LandingPage";
import { JobSearchPage } from "./components/pages/JobSearchPage";
import { UserDashboard } from "./components/pages/UserDashboard";
import { AiCoverLetterPage } from "./components/pages/AiCoverLetterPage";
import { AiJobMatchingPage } from "./components/pages/AiJobMatchingPage";
import { AiJobAggregationPage } from "./components/pages/AiJobAggregationPage";
import { AiCareerAdvisorPage } from "./components/pages/AiCareerAdvisorPage";
import { AiInterviewCoachPage } from "./components/pages/AiInterviewCoachPage";
import { JobSeekerPortal } from "./components/jobseeker/JobSeekerPortal";
import { EmployerPortalPage } from "./components/pages/EmployerPortalPage";
import { AiEngineSandbox } from "./components/aiEngine/AiEngineSandbox";
import { AdminPortal } from "./components/admin/AdminPortal";
import { AuthPage } from "./components/auth/AuthPage";
import { ProfilePortfolioPage } from "./components/profile/ProfilePortfolioPage";
import { AiResumeBuilderPage } from "./components/resume/AiResumeBuilderPage";
import { HighLevelArchitecture } from "./components/architecture/HighLevelArchitecture";
import { TechStackDesign } from "./components/architecture/TechStackDesign";
import { MicroservicesArch } from "./components/architecture/MicroservicesArch";
import { DatabaseArch } from "./components/architecture/DatabaseArch";
import { ApiArch } from "./components/architecture/ApiArch";
import { AiSystemArch } from "./components/architecture/AiSystemArch";
import { SecurityArch } from "./components/architecture/SecurityArch";
import { PerformanceArch } from "./components/architecture/PerformanceArch";
import { CloudDeployment } from "./components/architecture/CloudDeployment";
import { GlobalScalability } from "./components/architecture/GlobalScalability";
import { FloatingAiAssistant } from "./components/ui/FloatingAiAssistant";
import { KARYAB_METADATA } from "./data/architectureDocs";
import { Language, TRANSLATIONS, formatLangNumber } from "./data/translations";

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>("landing");
  const [language, setLanguage] = useState<Language>("fa"); // Default to Persian for full audit

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [language, isRtl]);

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 ${
        isRtl ? "rtl" : "ltr"
      }`}
    >
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main View Router */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "landing" && <LandingPage setActiveTab={setActiveTab} language={language} />}
        {activeTab === "job-search" && <JobSearchPage language={language} />}
        {activeTab === "user-dashboard" && <UserDashboard setActiveTab={setActiveTab} language={language} />}
        {activeTab === "profile-portfolio" && <ProfilePortfolioPage language={language} />}
        {activeTab === "resume-builder" && <AiResumeBuilderPage language={language} />}
        {activeTab === "cover-letter" && <AiCoverLetterPage language={language} />}
        {activeTab === "ai-job-matching" && <AiJobMatchingPage language={language} />}
        {activeTab === "ai-job-aggregation" && <AiJobAggregationPage language={language} />}
        {activeTab === "career-advisor" && <AiCareerAdvisorPage language={language} />}
        {activeTab === "interview-coach" && <AiInterviewCoachPage language={language} />}
        {activeTab === "employer-dashboard" && <EmployerPortalPage language={language} />}
        {activeTab === "admin-soc" && <AdminPortal language={language} />}
        {activeTab === "identity-auth" && <AuthPage language={language} setActiveTab={setActiveTab} />}
        {activeTab === "ai-sandbox" && <AiEngineSandbox language={language} />}

        {/* Architecture Blueprint Views */}
        {activeTab === "arch-blueprint" && <HighLevelArchitecture language={language} />}
        {activeTab === "tech-stack" && <TechStackDesign language={language} />}
        {activeTab === "microservices" && <MicroservicesArch language={language} />}
        {activeTab === "database" && <DatabaseArch language={language} />}
        {activeTab === "apis" && <ApiArch language={language} />}
        {activeTab === "ai-engine" && <AiSystemArch language={language} />}
        {activeTab === "security" && <SecurityArch language={language} />}
        {activeTab === "performance" && <PerformanceArch language={language} />}
        {activeTab === "deployment" && <CloudDeployment language={language} />}
        {activeTab === "scalability" && <GlobalScalability language={language} />}
      </main>

      {/* Floating AI Assistant */}
      <FloatingAiAssistant language={language} />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/50 py-8 px-4 mt-16 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white">
              K
            </div>
            <div>
              <p className="text-white font-semibold">{t.platformName}</p>
              <p className="text-[11px] text-slate-400">
                {t.founderLabel}: <strong className="text-slate-200">{KARYAB_METADATA.founder}</strong> ({KARYAB_METADATA.country})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-400 font-mono text-[11px]">
            <span>{t.version || "Version"}: {formatLangNumber(KARYAB_METADATA.version, language)}</span>
            <span>•</span>
            <span>Google AI Studio Build</span>
            <span>•</span>
            <span className="text-emerald-400 font-bold">{t.lighthouseTarget || "Lighthouse Target 100/100"}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
