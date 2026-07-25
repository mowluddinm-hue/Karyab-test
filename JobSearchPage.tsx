import React, { useState, useEffect } from "react";
import { MOCK_JOBS } from "../../data/mockData";
import { JobVacancy } from "../../types";
import { Language, TRANSLATIONS, formatLangNumber } from "../../data/translations";
import { useAuth } from "../../context/AuthContext";
import {
  Search,
  MapPin,
  CheckCircle2
} from "lucide-react";

interface JobSearchPageProps {
  language: Language;
}

// Converts a real job row coming back from the /api/jobs endpoint into the
// shape the rest of the UI (JobVacancy) already expects.
function mapBackendJob(j: any): JobVacancy {
  const employmentTypeMap: Record<string, JobVacancy["jobType"]> = {
    FULL_TIME: "Full-Time",
    PART_TIME: "Part-Time",
    CONTRACT: "Contract",
    INTERNSHIP: "Contract",
    REMOTE: "Full-Time"
  };
  return {
    id: j.id,
    title: j.title,
    companyName: j.companyName,
    location: j.location || "—",
    isRemote: !!j.isRemote,
    jobType: employmentTypeMap[j.employmentType] || "Full-Time",
    salaryRange: j.salaryRange || "Negotiable",
    category: j.category || "General",
    skillsRequired: j.skillsRequired || [],
    experienceLevel: (j.experienceLevel as JobVacancy["experienceLevel"]) || "Mid",
    description: j.description || "",
    postedDate: j.postedDate || new Date().toISOString(),
    applicantsCount: j.applicantsCount || 0
  };
}

export const JobSearchPage: React.FC<JobSearchPageProps> = ({ language }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  const { token, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [isRemoteOnly, setIsRemoteOnly] = useState(false);
  const [minMatchFilter, setMinMatchFilter] = useState(80);
  const [realJobs, setRealJobs] = useState<JobVacancy[] | null>(null);
  const [selectedJob, setSelectedJob] = useState<JobVacancy>(MOCK_JOBS[0]);
  const [appliedJobs, setAppliedJobs] = useState<Record<string, boolean>>({});
  const [applyError, setApplyError] = useState<string | null>(null);

  // Load real, persisted job postings from the database. If the server can't
  // be reached for some reason we keep showing the sample listings instead
  // of leaving the page blank.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/jobs");
        if (!res.ok) throw new Error("Failed to load jobs");
        const data = await res.json();
        if (!cancelled) setRealJobs((data.jobs || []).map(mapBackendJob));
      } catch {
        if (!cancelled) setRealJobs(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const allJobs = realJobs && realJobs.length > 0 ? realJobs : MOCK_JOBS;

  useEffect(() => {
    if (allJobs.length > 0) setSelectedJob(allJobs[0]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [realJobs]);

  const filteredJobs = allJobs.filter((j) => {
    const matchesSearch =
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.skillsRequired.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === "ALL" || j.category === selectedCategory;
    const matchesRemote = !isRemoteOnly || j.isRemote;
    const matchesScore = (j.featuredAiScore || 85) >= minMatchFilter;

    return matchesSearch && matchesCategory && matchesRemote && matchesScore;
  });

  const handleApply = async (jobId: string, title: string) => {
    setApplyError(null);

    if (!token || !user) {
      setApplyError(
        language === "fa"
          ? "برای ارسال درخواست، لطفاً ابتدا وارد حساب کاربری خود شوید."
          : "Please sign in first to apply for this job."
      );
      return;
    }
    if (user.role !== "JOB_SEEKER") {
      setApplyError(
        language === "fa"
          ? "فقط حساب‌های کارجو می‌توانند برای این آگهی درخواست دهند."
          : "Only job seeker accounts can apply to jobs."
      );
      return;
    }

    // Real, persisted job postings live in the database and can be applied to.
    // Sample/demo listings (shown only when the database is empty) are not.
    const isRealJob = !!realJobs?.some((j) => j.id === jobId);
    if (!isRealJob) {
      setApplyError(
        language === "fa"
          ? "این یک آگهی نمونه است. با ثبت یک آگهی واقعی توسط کارفرما، می‌توانید برایش درخواست دهید."
          : "This is a sample listing. Real applications only work on jobs actually posted by an employer."
      );
      return;
    }

    try {
      const res = await fetch(`/api/jobs/${jobId}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to apply");
      setAppliedJobs((prev) => ({ ...prev, [jobId]: true }));
    } catch (err: any) {
      setApplyError(err.message || "Failed to submit application.");
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn" dir={isRtl ? "rtl" : "ltr"}>
      {/* Search Header Bar */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{t.navJobs}</h2>
            <p className="text-xs text-slate-400 mt-1">
              {language === "fa"
                ? "جستجوی دقیق فرصت‌های شغلی بر اساس نمره تطبیق برداری هوش مصنوعی."
                : language === "ps"
                ? "د AI د ویکٹر مطابقت په درلودلو د کاري دندو لټون."
                : "Explore vacancies with real-time vector match scores powered by Gemini AI."}
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            {formatLangNumber(filteredJobs.length, language)} {language === "fa" ? "فرصت یافت شد" : language === "ps" ? "دندې وموندل شوې" : "Vacancies Found"}
          </span>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className={`w-4 h-4 text-slate-500 absolute top-3 ${isRtl ? "right-3" : "left-3"}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className={`w-full py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 ${
                isRtl ? "pr-9 pl-4" : "pl-9 pr-4"
              }`}
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="ALL">{t.all} {t.category}</option>
              <option value="Artificial Intelligence">هوش مصنوعی (AI)</option>
              <option value="Cloud Engineering">مهندسی ابری (Cloud)</option>
              <option value="NGO & Public Health">موسسات و بهداشت عمومی</option>
              <option value="Software Engineering">مهندسی نرم‌افزار</option>
              <option value="Cybersecurity">امنیت سایبری</option>
            </select>
          </div>

          <div className="md:col-span-3 flex items-center justify-between px-3 bg-slate-950 border border-slate-800 rounded-xl">
            <span className="text-xs text-slate-300">{t.remote}</span>
            <input
              type="checkbox"
              checked={isRemoteOnly}
              onChange={(e) => setIsRemoteOnly(e.target.checked)}
              className="accent-emerald-500 w-4 h-4 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Main Job List & Detail Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Job List */}
        <div className="lg:col-span-5 space-y-3">
          {filteredJobs.length === 0 ? (
            <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-2">
              <p className="text-sm font-semibold text-white">{t.noJobsFound}</p>
              <p className="text-xs text-slate-400">{t.tryDifferentSearch}</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  selectedJob.id === job.id
                    ? "bg-slate-800 border-emerald-500 shadow-xl"
                    : "bg-slate-900 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-400">{job.companyName}</span>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800 font-bold">
                    {t.aiMatchScore}: {formatLangNumber(job.featuredAiScore || 85, language)}٪
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white mt-1.5">{job.title}</h3>

                <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-2">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    {job.location}
                  </span>
                  <span>• {job.jobType}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {job.skillsRequired.slice(0, 3).map((s, i) => (
                    <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Selected Job Detail Panel */}
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex items-start justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-mono text-indigo-400 font-semibold">{selectedJob.companyName}</span>
              <h3 className="text-xl font-bold text-white mt-1">{selectedJob.title}</h3>
              <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {selectedJob.location}
                </span>
                <span>• {selectedJob.jobType}</span>
                <span className="text-emerald-400 font-semibold">{selectedJob.salaryRange}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 block font-mono">{t.aiMatchScore}</span>
              <span className="text-2xl font-bold font-mono text-emerald-400">{formatLangNumber(selectedJob.featuredAiScore || 85, language)}٪</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">{t.skills}</h4>
            <div className="flex flex-wrap gap-2">
              {selectedJob.skillsRequired.map((skill, i) => (
                <span key={i} className="px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">{t.navJobs}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{selectedJob.description}</p>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">
                {formatLangNumber(selectedJob.applicantsCount, language)} {language === "fa" ? "درخواست ثبت شده" : language === "ps" ? "غوښتنې ثبت شوي" : "Candidates Applied"}
              </span>

              {appliedJobs[selectedJob.id] ? (
                <span className="px-4 py-2 rounded-xl bg-emerald-950 text-emerald-400 font-semibold text-xs border border-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> {language === "fa" ? "درخواست ثبت شد" : language === "ps" ? "غوښتنه وسپارل شوه" : "Application Submitted"}
                </span>
              ) : (
                <button
                  onClick={() => handleApply(selectedJob.id, selectedJob.title)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-lg shadow-emerald-900/30 transition-all"
                >
                  {t.applyNow}
                </button>
              )}
            </div>
            {applyError && (
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800 text-xs text-rose-300">{applyError}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
