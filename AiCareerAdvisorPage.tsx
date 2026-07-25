import React, { useState } from "react";
import { Language, TRANSLATIONS, formatLangNumber } from "../../data/translations";

interface AiCareerAdvisorPageProps {
  language?: Language;
}

export const AiCareerAdvisorPage: React.FC<AiCareerAdvisorPageProps> = ({ language = "en" }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";

  const [currentRole, setCurrentRole] = useState("Senior Software Architect");
  const [targetRole, setTargetRole] = useState("Chief Technology Officer (CTO) / VP of AI");
  const [skills, setSkills] = useState("React, TypeScript, Node.js, Express, PostgreSQL, Microservices");
  const [expYears, setExpYears] = useState("6");

  const [careerResult, setCareerResult] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleAnalyzeCareer = async () => {
    setIsGenerating(true);
    setCareerResult(null);

    try {
      const res = await fetch("/api/ai/career-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentRole,
          targetRole,
          currentSkills: skills,
          experienceYears: expYears
        })
      });

      const data = await res.json();
      setCareerResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn" dir={isRtl ? "rtl" : "ltr"}>
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 text-xs font-mono font-semibold">
          {language === "fa"
            ? "موتور نقشه راه و استراتژیست شغلی AI"
            : language === "ps"
            ? "د کاری تګلارې او جوړښت AI انجن"
            : "AI CAREER STRATEGIST & ROADMAP ENGINE"}
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          {t.aiCareerAdvisorTitle}
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          {t.aiCareerAdvisorDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Inputs */}
        <div className="lg:col-span-5 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white">
            {language === "fa" ? "ورودی‌های مسیر شغلی" : language === "ps" ? "د مسلک مالومات" : "Career Trajectory Input"}
          </h3>

          <div>
            <label className="text-xs text-slate-400 block mb-1">
              {language === "fa" ? "عنوان شغل فعلی" : language === "ps" ? "د اوسنۍ دندې نوم" : "Current Role Title"}
            </label>
            <input
              type="text"
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">
              {language === "fa" ? "عنوان شغل هدف (چشم‌انداز)" : language === "ps" ? "د هدف دندې سرلیک" : "Target Role Vision"}
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">
              {language === "fa" ? "فهرست مهارت‌های فعلی" : language === "ps" ? "د اوسنیو مهارتونو لست" : "Current Skillset Inventory"}
            </label>
            <textarea
              rows={3}
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white"
            ></textarea>
          </div>

          <button
            onClick={handleAnalyzeCareer}
            disabled={isGenerating}
            className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-900/30 transition-all disabled:opacity-50"
          >
            {isGenerating
              ? (language === "fa" ? "در حال تحلیل مسیر شغلی..." : language === "ps" ? "د کاری بهیر شننه..." : "Analyzing Career Trajectory...")
              : t.planCareer}
          </button>
        </div>

        {/* Output */}
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <h3 className="text-base font-bold text-white">
            {language === "fa" ? "پیش‌بینی ۵ ساله و نقشه راه AI" : language === "ps" ? "د ۵ کلونو کاری وړاندوېنه او پلان" : "AI Predicted Trajectory & Roadmap"}
          </h3>

          {careerResult ? (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-purple-950/40 p-5 rounded-2xl border border-purple-500/30 text-center">
                <span className="text-xs text-slate-400 font-mono block">
                  {language === "fa" ? "عنوان پیش‌بینی‌شده ۵ سال آینده" : language === "ps" ? "د ۵ کلونو وړاندوېنه شوی عنوان" : "5-Year Predicted Career Title"}
                </span>
                <span className="text-2xl font-extrabold text-purple-400 font-mono block mt-1">
                  {careerResult.predicted5YearTitle}
                </span>
                <span className="text-xs text-emerald-400 font-medium block mt-1">
                  {language === "fa" ? "میزان آمادگی:" : language === "ps" ? "د چمتووالي کچه:" : "Role Readiness:"} {formatLangNumber(careerResult.readinessScore, language || "en")}٪
                </span>
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 uppercase block mb-2">
                  {language === "fa" ? "کمبودهای مهارتی تشخیص داده شده" : language === "ps" ? "موندل شوي نیمګړتیاوې" : "Detected Skill Gaps"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {careerResult.skillGaps?.map((gap: string, i: number) => (
                    <span key={i} className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs text-amber-300 font-mono">
                      • {gap}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-mono text-purple-400 uppercase block mb-2">
                  {language === "fa" ? "فازهای عملیاتی یادگیری" : language === "ps" ? "د زده کړې لړۍ" : "Actionable Learning Phases"}
                </span>
                <div className="space-y-3">
                  {careerResult.learningRoadmap?.map((item: any, i: number) => (
                    <div key={i} className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                      <div className="flex justify-between text-xs font-bold text-white font-mono">
                        <span className="text-purple-400">{item.phase}</span>
                        <span>{item.goal}</span>
                      </div>
                      <p className="text-xs text-slate-400">{item.action}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-500 text-xs">
              {language === "fa"
                ? "برای محاسبه کمبودهای مهارتی و تحلیل مسیر شغلی، دکمه برنامه ریزی شغلی را فشار دهید."
                : language === "ps"
                ? "د کاری بهیر او نقشه جوړولو لپاره پورته انلاین تکمه کېکاږئ."
                : "Click 'Plan Career' to compute skill gaps & trajectory"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
