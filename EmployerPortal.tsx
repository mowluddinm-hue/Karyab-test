import React, { useState, useEffect, useCallback } from "react";
import { Briefcase, Plus, Users, CheckCircle2, Clock, XCircle, ShieldCheck, Building } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

type VerificationStatus = "PENDING" | "SUBMITTED" | "VERIFIED" | "REJECTED";

interface CompanyRecord {
  id: string;
  name: string;
  verification_status: VerificationStatus;
  rejection_reason: string | null;
}

interface MyJob {
  id: string;
  title: string;
  location: string | null;
  status: string;
  viewsCount: number;
  applicantsCount: number;
  createdAt: string;
}

const STATUS_STYLES: Record<VerificationStatus, { label: string; className: string; icon: React.ReactNode }> = {
  PENDING: {
    label: "هنوز اطلاعات شرکت ارسال نشده",
    className: "bg-amber-950 text-amber-400 border-amber-800",
    icon: <Clock className="w-4 h-4" />
  },
  SUBMITTED: {
    label: "در انتظار بررسی ادمین",
    className: "bg-blue-950 text-blue-400 border-blue-800",
    icon: <Clock className="w-4 h-4" />
  },
  VERIFIED: {
    label: "تایید شده",
    className: "bg-emerald-950 text-emerald-400 border-emerald-800",
    icon: <CheckCircle2 className="w-4 h-4" />
  },
  REJECTED: {
    label: "رد شده",
    className: "bg-red-950 text-red-400 border-red-800",
    icon: <XCircle className="w-4 h-4" />
  }
};

export const EmployerPortal: React.FC = () => {
  const { token } = useAuth();
  const [company, setCompany] = useState<CompanyRecord | null>(null);
  const [status, setStatus] = useState<VerificationStatus>("PENDING");
  const [jobs, setJobs] = useState<MyJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [showNewJobModal, setShowNewJobModal] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Verification form state
  const [vName, setVName] = useState("");
  const [vRegNumber, setVRegNumber] = useState("");
  const [vOfficialEmail, setVOfficialEmail] = useState("");
  const [vWebsite, setVWebsite] = useState("");
  const [vPhone, setVPhone] = useState("");
  const [vIndustry, setVIndustry] = useState("");

  // New job form state
  const [jobTitle, setJobTitle] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobType, setJobType] = useState("Full-Time");
  const [jobSalary, setJobSalary] = useState("");
  const [jobSkills, setJobSkills] = useState("");
  const [jobDesc, setJobDesc] = useState("");

  const authHeaders = useCallback(
    (): Record<string, string> => (token ? { Authorization: `Bearer ${token}` } : {}),
    [token]
  );

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [verRes, jobsRes] = await Promise.all([
        fetch("/api/employer/company/verification", { headers: authHeaders() }),
        fetch("/api/employer/jobs/mine", { headers: authHeaders() })
      ]);
      const verData = await verRes.json();
      const jobsData = await jobsRes.json();
      setStatus(verData.verificationStatus || "PENDING");
      setCompany(verData.company || null);
      setJobs(jobsData.jobs || []);
    } catch {
      // Network/API error - leave defaults, user can retry.
    } finally {
      setLoading(false);
    }
  }, [authHeaders]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSubmitVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/employer/company/verification", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({
          name: vName,
          registrationNumber: vRegNumber,
          officialEmail: vOfficialEmail,
          website: vWebsite || undefined,
          contactPhone: vPhone || undefined,
          industry: vIndustry || undefined
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "ارسال اطلاعات ناکام شد.");
      setShowVerifyModal(false);
      await loadAll();
    } catch (err: any) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/employer/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({
          title: jobTitle,
          companyName: company?.name,
          location: jobLocation,
          employmentType: jobType,
          salaryRange: jobSalary,
          skills: jobSkills.split(",").map((s) => s.trim()).filter(Boolean),
          description: jobDesc
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "انتشار آگهی ناکام شد.");
      setShowNewJobModal(false);
      setJobTitle(""); setJobLocation(""); setJobSalary(""); setJobSkills(""); setJobDesc("");
      await loadAll();
    } catch (err: any) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const isVerified = status === "VERIFIED";
  const statusMeta = STATUS_STYLES[status];

  return (
    <div className="space-y-6 animate-fadeIn" dir="rtl">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-blue-400 bg-blue-950 px-2.5 py-1 rounded border border-blue-800">
            مرکز استخدام کارفرمایان و سازمان‌ها
          </span>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-2">پنل کارفرما</h2>
          <p className="text-xs text-slate-400 mt-1">
            آگهی‌های شغلی خود را منتشر کنید و درخواست‌ها را مدیریت کنید.
          </p>
        </div>

        <button
          onClick={() => (isVerified ? setShowNewJobModal(true) : setShowVerifyModal(true))}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-900/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          {isVerified ? "انتشار آگهی جدید" : "تکمیل تایید هویت شرکت"}
        </button>
      </div>

      {/* Verification status banner */}
      <div className={`rounded-2xl p-5 border flex items-start gap-3 ${statusMeta.className}`}>
        <div className="mt-0.5">{statusMeta.icon}</div>
        <div className="flex-1">
          <p className="text-sm font-semibold">{statusMeta.label}</p>
          {status === "PENDING" && (
            <p className="text-xs mt-1 opacity-80">
              برای انتشار آگهی شغلی، ابتدا باید اطلاعات رسمی شرکت خود (نام قانونی، شماره جواز کسب، ایمیل رسمی) را
              ارسال کنید تا ادمین آن را بررسی کند.
            </p>
          )}
          {status === "SUBMITTED" && (
            <p className="text-xs mt-1 opacity-80">
              اطلاعات شرکت شما ارسال شده و در انتظار بررسی تیم Karyab AI است. معمولاً این کار کمتر از ۴۸ ساعت طول می‌کشد.
            </p>
          )}
          {status === "REJECTED" && company?.rejection_reason && (
            <p className="text-xs mt-1 opacity-80">دلیل رد: {company.rejection_reason}</p>
          )}
          {status === "VERIFIED" && (
            <p className="text-xs mt-1 opacity-80 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> شرکت شما تایید شده و می‌توانید آگهی منتشر کنید.
            </p>
          )}
        </div>
        {(status === "PENDING" || status === "REJECTED") && (
          <button
            onClick={() => setShowVerifyModal(true)}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors whitespace-nowrap"
          >
            {status === "REJECTED" ? "ارسال دوباره" : "شروع تایید هویت"}
          </button>
        )}
      </div>

      {/* My jobs */}
      {loading ? (
        <div className="text-center text-slate-500 text-sm py-10">در حال بارگذاری...</div>
      ) : jobs.length === 0 ? (
        <div className="bg-slate-900 rounded-2xl p-10 border border-slate-800 text-center">
          <Briefcase className="w-8 h-8 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">هنوز هیچ آگهی شغلی منتشر نکرده‌اید.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div key={job.id} className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4 hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-blue-400 bg-blue-950 px-2 py-0.5 rounded border border-blue-800">
                  {job.status}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {new Date(job.createdAt).toLocaleDateString("fa-IR")}
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{job.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{job.location}</p>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div>
                  <span className="text-[11px] text-slate-400 block">تعداد متقاضی</span>
                  <span className="text-sm font-bold font-mono text-white">{job.applicantsCount}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 block">بازدید</span>
                  <span className="text-sm font-bold font-mono text-emerald-400">{job.viewsCount}</span>
                </div>
              </div>
              <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center justify-center gap-2">
                <Users className="w-3.5 h-3.5" /> مشاهده متقاضیان ({job.applicantsCount})
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Verification Modal */}
      {showVerifyModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center gap-2">
              <Building className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-bold text-white">تایید هویت شرکت</h3>
            </div>
            <p className="text-xs text-slate-400">
              این اطلاعات فقط برای بررسی داخلی تیم Karyab AI استفاده می‌شود و به دیگران نمایش داده نمی‌شود.
            </p>

            {formError && (
              <div className="text-xs text-red-400 bg-red-950 border border-red-800 rounded-xl p-3">{formError}</div>
            )}

            <form onSubmit={handleSubmitVerification} className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">نام رسمی/قانونی شرکت *</label>
                <input required value={vName} onChange={(e) => setVName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">شماره جواز کسب / ثبت شرکت *</label>
                <input required value={vRegNumber} onChange={(e) => setVRegNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">ایمیل رسمی شرکت *</label>
                <input required type="email" value={vOfficialEmail} onChange={(e) => setVOfficialEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">شماره تماس</label>
                  <input value={vPhone} onChange={(e) => setVPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">وب‌سایت</label>
                  <input value={vWebsite} onChange={(e) => setVWebsite(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">صنعت</label>
                <input value={vIndustry} onChange={(e) => setVIndustry(e.target.value)}
                  placeholder="مثلاً مخابرات، لوجستیک"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowVerifyModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl">
                  بستن
                </button>
                <button type="submit" disabled={submitting}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold rounded-xl shadow-lg">
                  {submitting ? "در حال ارسال..." : "ارسال برای بررسی"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Job Modal (only reachable once verified) */}
      {showNewJobModal && isVerified && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white">انتشار آگهی شغلی جدید</h3>

            {formError && (
              <div className="text-xs text-red-400 bg-red-950 border border-red-800 rounded-xl p-3">{formError}</div>
            )}

            <form onSubmit={handleCreateJob} className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">عنوان شغل *</label>
                <input required value={jobTitle} onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">موقعیت</label>
                  <input value={jobLocation} onChange={(e) => setJobLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">معاش</label>
                  <input value={jobSalary} onChange={(e) => setJobSalary(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">مهارت‌های مورد نیاز (با کاما جدا کنید)</label>
                <input value={jobSkills} onChange={(e) => setJobSkills(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">توضیحات شغل *</label>
                <textarea required rows={4} value={jobDesc} onChange={(e) => setJobDesc(e.target.value)}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white" />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowNewJobModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl">
                  لغو
                </button>
                <button type="submit" disabled={submitting}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold rounded-xl shadow-lg">
                  {submitting ? "در حال انتشار..." : "انتشار آگهی"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
