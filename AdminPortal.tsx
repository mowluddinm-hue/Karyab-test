import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  ShieldCheck,
  ShieldAlert,
  Users,
  Building2,
  Briefcase,
  Activity,
  DollarSign,
  TrendingUp,
  Cpu,
  FileText,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  BarChart3,
  Bell,
  Megaphone,
  Settings,
  Database,
  Lock,
  Layers,
  RefreshCw,
  Eye,
  Trash2,
  UserCheck,
  Ban,
  Send,
  Download,
  Terminal,
  Globe,
  Radio,
  Clock,
  Sparkles,
  CreditCard,
  Key,
  Sliders,
  Flag
} from "lucide-react";
import {
  AdminUser,
  AdminOverviewStats,
  AdminUserItem,
  AdminCompanyVerification,
  AdminJobModerationItem,
  AdminAiTelemetry,
  AdminSecurityLog,
  AdminRevenueReport
} from "../../types";

import { Language, TRANSLATIONS } from "../../data/translations";

interface AdminPortalProps {
  language?: Language;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ language = "en" }) => {
  const { token } = useAuth();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  // Current logged in admin role
  const [adminUser] = useState<AdminUser>({
    id: "adm_super_01",
    name: "Mowluddin Mohammadi",
    email: "mowluddin.m@karyab.ai",
    role: "SUPER_ADMIN",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    twoFactorEnabled: true,
    lastLogin: "2026-07-21 23:45:00"
  });

  // Active Tab
  const [activeTab, setActiveTab] = useState<
    | "OVERVIEW"
    | "USER_MGMT"
    | "COMPANY_VERIFICATION"
    | "JOB_MODERATION"
    | "AI_MONITORING"
    | "CMS_CONTENT"
    | "ANALYTICS_BI"
    | "FINANCE_PAYMENTS"
    | "ADS_CAMPAIGN"
    | "NOTIFICATIONS"
    | "SECURITY_SOC"
    | "GLOBAL_SETTINGS"
    | "DB_DDL"
  >("OVERVIEW");

  // State: Platform Stats
  const [stats, setStats] = useState<AdminOverviewStats>({
    totalUsers: 142850,
    activeUsers24h: 18420,
    newRegistrationsToday: 840,
    totalCompanies: 3120,
    verifiedCompanies: 2890,
    totalJobs: 12450,
    activeJobs: 4890,
    successfulHires: 18400,
    aiRequests24h: 94200,
    aiAccuracyScore: 98.4,
    monthlyRevenueUsd: 184500,
    mrrGrowthPercentage: 24.5,
    threatsBlocked24h: 342
  });

  // State: User Management
  const [usersList, setUsersList] = useState<AdminUserItem[]>([
    {
      id: "usr_101",
      name: "Ahmad Mohammadi",
      email: "ahmad.m@karyab.dev",
      role: "JOBSEEKER",
      status: "VERIFIED",
      aiUsageCount: 42,
      applicationsCount: 18,
      joinedAt: "2026-01-15",
      location: "Kabul, Afghanistan"
    },
    {
      id: "usr_102",
      name: "Sara Rahimi",
      email: "sara.r@karyab.dev",
      role: "JOBSEEKER",
      status: "ACTIVE",
      aiUsageCount: 29,
      applicationsCount: 12,
      joinedAt: "2026-02-10",
      location: "Herat, Afghanistan"
    },
    {
      id: "usr_103",
      name: "Karyab Enterprise Systems Admin",
      email: "hr@karyab-enterprise.org",
      role: "EMPLOYER",
      status: "VERIFIED",
      aiUsageCount: 184,
      applicationsCount: 486,
      joinedAt: "2025-11-01",
      location: "Kabul & Dubai"
    },
    {
      id: "usr_104",
      name: "Kabul University Placement Officer",
      email: "careers@ku.edu.af",
      role: "UNIVERSITY",
      status: "VERIFIED",
      aiUsageCount: 110,
      applicationsCount: 1200,
      joinedAt: "2025-09-12",
      location: "Kabul"
    },
    {
      id: "usr_105",
      name: "Suspicious User Account",
      email: "spam.test@burner.net",
      role: "JOBSEEKER",
      status: "FLAGGED",
      aiUsageCount: 2,
      applicationsCount: 0,
      joinedAt: "2026-07-20",
      location: "Unknown IP"
    }
  ]);
  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("ALL");

  // State: Company Verifications
  const [companiesQueue, setCompaniesQueue] = useState<AdminCompanyVerification[]>([]);
  const [companiesQueueLoading, setCompaniesQueueLoading] = useState(false);

  const authHeaders = useCallback(
    (): Record<string, string> => (token ? { Authorization: `Bearer ${token}` } : {}),
    [token]
  );

  // Real pending-verification companies, loaded from the server (replaces demo data).
  const loadCompaniesQueue = useCallback(async () => {
    setCompaniesQueueLoading(true);
    try {
      const res = await fetch("/api/admin/companies/pending", { headers: authHeaders() });
      const data = await res.json();
      const mapped: AdminCompanyVerification[] = (data.companies || []).map((c: any) => ({
        id: c.id,
        companyName: c.name,
        licenseNumber: c.registration_number || "N/A",
        type: "PRIVATE_COMPANY",
        trustScore: 0,
        riskLevel: "MEDIUM",
        submittedAt: c.submitted_at || c.created_at,
        status: "PENDING",
        documentsUrl: ""
      }));
      setCompaniesQueue(mapped);
    } catch (err) {
      console.error("Failed to load pending companies", err);
    } finally {
      setCompaniesQueueLoading(false);
    }
  }, [authHeaders]);

  useEffect(() => {
    if (activeTab === "COMPANY_VERIFICATION") {
      loadCompaniesQueue();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  // State: Job Moderation Queue
  const [jobsQueue, setJobsQueue] = useState<AdminJobModerationItem[]>([
    {
      id: "mod_job_1",
      title: "Senior Full Stack Systems Architect",
      companyName: "Karyab Enterprise Systems",
      category: "Information Technology",
      spamRiskScore: 2,
      status: "APPROVED",
      postedAt: "2026-07-21"
    },
    {
      id: "mod_job_2",
      title: "Unrealistic Work From Home Offer - $10,000/day",
      companyName: "Unknown Global Agency",
      category: "Data Entry",
      spamRiskScore: 98,
      status: "FLAGGED",
      flaggedReason: "AI Spam Detector triggered: Unrealistic salary & wire transfer request keywords detected.",
      postedAt: "2026-07-21"
    },
    {
      id: "mod_job_3",
      title: "Civil Engineering Project Manager",
      companyName: "Kabul Urban Infrastructure Corp",
      category: "Engineering & Construction",
      spamRiskScore: 5,
      status: "PENDING",
      postedAt: "2026-07-20"
    }
  ]);

  // State: AI Telemetry
  const [aiTelemetry, setAiTelemetry] = useState<AdminAiTelemetry[]>([
    {
      serviceName: "AI Resume Builder & Optimizer",
      totalCalls24h: 34200,
      avgLatencyMs: 420,
      successRate: 99.8,
      errorRate: 0.2,
      topModel: "Gemini 2.5 Flash"
    },
    {
      serviceName: "Vector Candidate Matching Engine",
      totalCalls24h: 28400,
      avgLatencyMs: 180,
      successRate: 99.9,
      errorRate: 0.1,
      topModel: "PostgreSQL pgvector Embeddings"
    },
    {
      serviceName: "AI Avatar Interview Coach",
      totalCalls24h: 18900,
      avgLatencyMs: 650,
      successRate: 99.4,
      errorRate: 0.6,
      topModel: "Gemini 2.5 Flash + WebAudio Synth"
    },
    {
      serviceName: "Multilingual Vacancy Translator",
      totalCalls24h: 12700,
      avgLatencyMs: 290,
      successRate: 100.0,
      errorRate: 0.0,
      topModel: "Gemini 2.5 Flash"
    }
  ]);

  // State: Security SOC Logs
  const [socLogs, setSocLogs] = useState<AdminSecurityLog[]>([
    {
      id: "soc_log_1",
      timestamp: "2026-07-21 23:40:12",
      ip: "185.220.101.4",
      action: "Rate Limit Exceeded on /api/ai/resume-optimize",
      severity: "WARNING",
      userAgent: "Python-requests/2.28.1",
      details: "Automated scraper blocked by Cloudflare WAF + IP Throttling"
    },
    {
      id: "soc_log_2",
      timestamp: "2026-07-21 22:15:00",
      ip: "103.28.132.88",
      action: "Super Admin 2FA Authenticated",
      severity: "INFO",
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      details: "Mowluddin Mohammadi authenticated via WebAuthn Hardware Token"
    },
    {
      id: "soc_log_3",
      timestamp: "2026-07-21 19:10:44",
      ip: "194.26.29.112",
      action: "SQL Injection Probe Intercepted",
      severity: "CRITICAL",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      details: "Payload contained union select on /api/job-seeker/search. Automatically blacklisted."
    }
  ]);

  // State: Broadcast Notification
  const [broadcastTitle, setBroadcastTitle] = useState("Karyab AI 2.0 Global Platform Upgrade");
  const [broadcastMessage, setBroadcastMessage] = useState(
    "We have launched enhanced AI Candidate Vector Matching and Employer ATS workflow tools. Explore your upgraded dashboard now!"
  );
  const [broadcastTarget, setBroadcastTarget] = useState("ALL_USERS");
  const [broadcastStatus, setBroadcastStatus] = useState<string | null>(null);

  // Load API data on mount
  useEffect(() => {
    fetch("/api/admin/overview-stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error(err));

    fetch("/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        if (data.users) setUsersList(data.users);
      })
      .catch((err) => console.error(err));

    fetch("/api/admin/companies/queue")
      .then((res) => res.json())
      .then((data) => {
        if (data.queue) setCompaniesQueue(data.queue);
      })
      .catch((err) => console.error(err));

    fetch("/api/admin/jobs/moderation")
      .then((res) => res.json())
      .then((data) => {
        if (data.jobs) setJobsQueue(data.jobs);
      })
      .catch((err) => console.error(err));

    fetch("/api/admin/ai/telemetry")
      .then((res) => res.json())
      .then((data) => {
        if (data.telemetry) setAiTelemetry(data.telemetry);
      })
      .catch((err) => console.error(err));

    fetch("/api/admin/security/soc-logs")
      .then((res) => res.json())
      .then((data) => {
        if (data.logs) setSocLogs(data.logs);
      })
      .catch((err) => console.error(err));
  }, []);

  // Handlers
  const handleUpdateUserStatus = async (userId: string, newStatus: AdminUserItem["status"]) => {
    try {
      await fetch("/api/admin/users/update-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, newStatus })
      });
      setUsersList((prev) => prev.map((u) => (u.id === userId ? { ...u, status: newStatus } : u)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerifyCompany = async (id: string, action: "APPROVE" | "REJECT") => {
    try {
      const res = await fetch(`/api/admin/companies/${id}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({
          decision: action === "APPROVE" ? "VERIFIED" : "REJECTED",
          rejectionReason: action === "REJECT" ? "Did not meet verification requirements." : undefined
        })
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        console.error("Review failed:", data.error);
        return;
      }
      // Remove from the pending queue since it's now decided.
      setCompaniesQueue((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleModerateJob = async (jobId: string, action: "APPROVE" | "REJECT" | "FLAG") => {
    try {
      await fetch("/api/admin/jobs/moderate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId, action })
      });
      setJobsQueue((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? { ...j, status: action === "APPROVE" ? "APPROVED" : action === "REJECT" ? "REJECTED" : "FLAGGED" }
            : j
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendBroadcast = async () => {
    try {
      const res = await fetch("/api/admin/notifications/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: broadcastTitle,
          message: broadcastMessage,
          targetGroup: broadcastTarget
        })
      });
      const data = await res.json();
      setBroadcastStatus(`Success: Broadcast queued for ${data.recipientCount} accounts via Email, Push & Telegram.`);
    } catch (err) {
      console.error(err);
      setBroadcastStatus("Failed to queue broadcast message.");
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Super Admin Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={adminUser.avatar}
            alt={adminUser.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-rose-500/40 shadow-xl"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                SUPER ADMIN PLATFORM COMMAND
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono">
                WEBAUTHN 2FA ENFORCED
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight mt-2 flex items-center gap-2">
              Karyab AI Global Control Center
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {adminUser.name} ({adminUser.email}) • Session ID: adm_sec_991823 • Last Login: {adminUser.lastLogin}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 shrink-0">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-mono block">SYSTEM STATUS</span>
            <span className="text-xs font-bold text-emerald-400 uppercase flex items-center gap-1 justify-end mt-0.5">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              ALL 10 MICROSERVICES HEALTHY
            </span>
            <span className="text-[10px] text-slate-400 block mt-0.5">
              Latency: 14ms • DB Pool: 85% Free
            </span>
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-slate-900/90 p-2 rounded-2xl border border-slate-800">
        <button
          onClick={() => setActiveTab("OVERVIEW")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "OVERVIEW"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Dashboard Overview</span>
        </button>

        <button
          onClick={() => setActiveTab("USER_MGMT")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "USER_MGMT"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>User Directory</span>
        </button>

        <button
          onClick={() => setActiveTab("COMPANY_VERIFICATION")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "COMPANY_VERIFICATION"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Company Verifications</span>
        </button>

        <button
          onClick={() => setActiveTab("JOB_MODERATION")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "JOB_MODERATION"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Job Moderation & AI Anti-Spam</span>
        </button>

        <button
          onClick={() => setActiveTab("AI_MONITORING")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "AI_MONITORING"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>AI Systems Telemetry</span>
        </button>

        <button
          onClick={() => setActiveTab("CMS_CONTENT")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "CMS_CONTENT"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>CMS & Resources</span>
        </button>

        <button
          onClick={() => setActiveTab("ANALYTICS_BI")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "ANALYTICS_BI"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Business Intelligence</span>
        </button>

        <button
          onClick={() => setActiveTab("FINANCE_PAYMENTS")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "FINANCE_PAYMENTS"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Revenue & Subscriptions</span>
        </button>

        <button
          onClick={() => setActiveTab("ADS_CAMPAIGN")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "ADS_CAMPAIGN"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>Ad Campaigns</span>
        </button>

        <button
          onClick={() => setActiveTab("NOTIFICATIONS")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "NOTIFICATIONS"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Broadcaster Hub</span>
        </button>

        <button
          onClick={() => setActiveTab("SECURITY_SOC")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "SECURITY_SOC"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-rose-300" />
          <span>Security Operations (SOC)</span>
        </button>

        <button
          onClick={() => setActiveTab("GLOBAL_SETTINGS")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "GLOBAL_SETTINGS"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>System Configs</span>
        </button>

        <button
          onClick={() => setActiveTab("DB_DDL")}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
            activeTab === "DB_DDL"
              ? "bg-rose-600 text-white shadow-lg shadow-rose-900/30"
              : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
          }`}
        >
          <Database className="w-4 h-4" />
          <span>DDL Schema</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW METRICS & STATISTICS */}
      {activeTab === "OVERVIEW" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Total Platform Users</span>
              <span className="text-2xl font-extrabold text-white font-mono block">{stats.totalUsers.toLocaleString()}</span>
              <span className="text-[10px] text-emerald-400 font-mono">+{stats.newRegistrationsToday} Today</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Verified Companies</span>
              <span className="text-2xl font-extrabold text-emerald-400 font-mono block">{stats.verifiedCompanies.toLocaleString()}</span>
              <span className="text-[10px] text-slate-500">Out of {stats.totalCompanies} Total</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Active Jobs</span>
              <span className="text-2xl font-extrabold text-blue-400 font-mono block">{stats.activeJobs.toLocaleString()}</span>
              <span className="text-[10px] text-slate-500">{stats.totalJobs.toLocaleString()} Lifetime</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Successful Hires</span>
              <span className="text-2xl font-extrabold text-indigo-400 font-mono block">{stats.successfulHires.toLocaleString()}</span>
              <span className="text-[10px] text-emerald-400 font-mono">100% Verified</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">24h AI Processing</span>
              <span className="text-2xl font-extrabold text-purple-400 font-mono block">{(stats.aiRequests24h / 1000).toFixed(1)}k Req</span>
              <span className="text-[10px] text-purple-400 font-mono">{stats.aiAccuracyScore}% Accuracy</span>
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Monthly Revenue</span>
              <span className="text-2xl font-extrabold text-amber-400 font-mono block">${(stats.monthlyRevenueUsd / 1000).toFixed(0)}k</span>
              <span className="text-[10px] text-emerald-400 font-mono">+{stats.mrrGrowthPercentage}% MoM</span>
            </div>
          </div>

          {/* Quick Security & AI Pulse Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  Security Operations Summary
                </span>
                <span className="text-xs font-mono text-rose-400 bg-rose-950 px-2 py-0.5 rounded border border-rose-800">
                  {stats.threatsBlocked24h} Threats Blocked (24h)
                </span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-300">Cloudflare Web Application Firewall (WAF)</span>
                  <span className="text-emerald-400 font-mono font-bold">ACTIVE (100% Clean)</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-300">Rate Limiting & DDoS Defense</span>
                  <span className="text-emerald-400 font-mono font-bold">1,000 req/min Cap</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-300">SQL Injection & XSS Guard</span>
                  <span className="text-emerald-400 font-mono font-bold">0 Breaches Detected</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>AI Infrastructure Status</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-300">Gemini 2.5 Flash API Status</span>
                  <span className="text-emerald-400 font-mono font-bold">OPERATIONAL (210ms avg)</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-300">PostgreSQL pgvector Store</span>
                  <span className="text-emerald-400 font-mono font-bold">142,850 Vector Embeddings</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                  <span className="text-slate-300">AI Avatar Interview Synthesizer</span>
                  <span className="text-emerald-400 font-mono font-bold">ONLINE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: USER DIRECTORY MANAGEMENT */}
      {activeTab === "USER_MGMT" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-rose-400" />
                <span>Global User Directory & Access Control</span>
              </h3>
              <p className="text-xs text-slate-400">
                Search, filter, verify, suspend, or delete accounts across JobSeekers, Employers, and Universities.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search name or email..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>

              <select
                value={userRoleFilter}
                onChange={(e) => setUserRoleFilter(e.target.value)}
                className="bg-slate-950 text-xs text-slate-300 p-2 rounded-xl border border-slate-800"
              >
                <option value="ALL">All Roles</option>
                <option value="JOBSEEKER">JobSeekers</option>
                <option value="EMPLOYER">Employers</option>
                <option value="UNIVERSITY">Universities</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono uppercase text-[10px]">
                <tr>
                  <th className="p-3.5 rounded-l-xl">User</th>
                  <th className="p-3.5">Role</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">AI Calls</th>
                  <th className="p-3.5">Joined</th>
                  <th className="p-3.5 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {usersList
                  .filter(
                    (u) =>
                      (userRoleFilter === "ALL" || u.role === userRoleFilter) &&
                      (u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
                        u.email.toLowerCase().includes(userSearch.toLowerCase()))
                  )
                  .map((u) => (
                    <tr key={u.id} className="hover:bg-slate-950/50 transition-all">
                      <td className="p-3.5 font-semibold text-white">
                        <div>{u.name}</div>
                        <div className="text-[10px] text-slate-500 font-mono">{u.email} • {u.location}</div>
                      </td>
                      <td className="p-3.5">
                        <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800 font-mono text-[10px]">
                          {u.role}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                            u.status === "VERIFIED"
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                              : u.status === "SUSPENDED"
                              ? "bg-rose-500/10 text-rose-400 border border-rose-500/30"
                              : u.status === "FLAGGED"
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                              : "bg-slate-800 text-slate-300"
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono text-purple-400">{u.aiUsageCount}</td>
                      <td className="p-3.5 font-mono text-slate-400">{u.joinedAt}</td>
                      <td className="p-3.5 text-right space-x-2">
                        {u.status !== "VERIFIED" && (
                          <button
                            onClick={() => handleUpdateUserStatus(u.id, "VERIFIED")}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] rounded-lg font-semibold"
                          >
                            Verify
                          </button>
                        )}
                        {u.status !== "SUSPENDED" ? (
                          <button
                            onClick={() => handleUpdateUserStatus(u.id, "SUSPENDED")}
                            className="px-2.5 py-1 bg-rose-600/80 hover:bg-rose-600 text-white text-[10px] rounded-lg font-semibold"
                          >
                            Suspend
                          </button>
                        ) : (
                          <button
                            onClick={() => handleUpdateUserStatus(u.id, "ACTIVE")}
                            className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white text-[10px] rounded-lg font-semibold"
                          >
                            Unsuspend
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: COMPANY VERIFICATIONS QUEUE */}
      {activeTab === "COMPANY_VERIFICATION" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span>Ministry & Organizational Verification Queue</span>
            </h3>
            <p className="text-xs text-slate-400">
              Review company business licenses, Ministry registrations, trust scores, and assign verified badges.
            </p>
          </div>

          {companiesQueueLoading && (
            <p className="text-xs text-slate-500">Loading pending companies...</p>
          )}
          {!companiesQueueLoading && companiesQueue.length === 0 && (
            <p className="text-xs text-slate-500">No companies are currently awaiting verification.</p>
          )}

          <div className="space-y-4">
            {companiesQueue.map((item) => (
              <div
                key={item.id}
                className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{item.companyName}</h4>
                  </div>

                  <p className="text-xs text-slate-400 font-mono">
                    License/Registration ID: {item.licenseNumber} • Submitted: {item.submittedAt}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {item.status === "PENDING" ? (
                    <>
                      <button
                        onClick={() => handleVerifyCompany(item.id, "APPROVE")}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow-lg transition-all"
                      >
                        Grant Verified Badge
                      </button>
                      <button
                        onClick={() => handleVerifyCompany(item.id, "REJECT")}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition-all"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-mono font-bold ${
                        item.status === "APPROVED" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40" : "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: JOB MODERATION & AI SPAM DETECTION */}
      {activeTab === "JOB_MODERATION" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-rose-400" />
              <span>Job Moderation & AI Anti-Spam Detector</span>
            </h3>
            <p className="text-xs text-slate-400">
              AI flags suspicious job vacancies, wire transfer requests, duplicate postings, and fake recruiters automatically.
            </p>
          </div>

          <div className="space-y-4">
            {jobsQueue.map((job) => (
              <div
                key={job.id}
                className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white">{job.title}</h4>
                    <span className="text-xs text-slate-400 font-mono">({job.companyName})</span>
                  </div>

                  <p className="text-xs text-slate-400">Category: {job.category} • Posted: {job.postedAt}</p>

                  {job.flaggedReason && (
                    <div className="bg-rose-950/40 p-3 rounded-xl border border-rose-800 text-xs text-rose-300 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{job.flaggedReason}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-slate-400 block">AI SPAM RISK</span>
                    <span
                      className={`text-base font-bold font-mono ${
                        job.spamRiskScore > 50 ? "text-rose-400" : "text-emerald-400"
                      }`}
                    >
                      {job.spamRiskScore}% Risk
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleModerateJob(job.id, "APPROVE")}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleModerateJob(job.id, "REJECT")}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: AI SYSTEM TELEMETRY */}
      {activeTab === "AI_MONITORING" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" />
              <span>AI Systems Real-Time Telemetry & Performance</span>
            </h3>
            <p className="text-xs text-slate-400">
              Monitor Gemini 2.5 Flash latency, vector embeddings throughput, accuracy metrics, and API health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiTelemetry.map((t, idx) => (
              <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.serviceName}</h4>
                    <span className="text-[10px] text-purple-400 font-mono block mt-0.5">{t.topModel}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono text-[10px]">
                    {t.successRate}% Success
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center bg-slate-900 p-3 rounded-xl border border-slate-800/80">
                  <div>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block">24h Volume</span>
                    <span className="text-sm font-bold text-white font-mono">{t.totalCalls24h.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block">Avg Latency</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono">{t.avgLatencyMs} ms</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 font-mono uppercase block">Error Rate</span>
                    <span className="text-sm font-bold text-rose-400 font-mono">{t.errorRate}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: REVENUE & FINANCIAL SYSTEM */}
      {activeTab === "FINANCE_PAYMENTS" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              <span>Revenue, Subscriptions & Payment Transactions</span>
            </h3>
            <p className="text-xs text-slate-400">
              Track Monthly Recurring Revenue (MRR), active subscriptions, gateway audits, and invoice payouts.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Monthly Recurring Revenue</span>
              <span className="text-2xl font-extrabold text-emerald-400 font-mono block mt-1">$184,500</span>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Annual Run Rate (ARR)</span>
              <span className="text-2xl font-extrabold text-blue-400 font-mono block mt-1">$2,214,000</span>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Active Paid Subscriptions</span>
              <span className="text-2xl font-extrabold text-indigo-400 font-mono block mt-1">1,240</span>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-mono uppercase block">Churn Rate</span>
              <span className="text-2xl font-extrabold text-purple-400 font-mono block mt-1">1.2%</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 10: BROADCASTER NOTIFICATION HUB */}
      {activeTab === "NOTIFICATIONS" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-rose-400" />
              <span>Multi-Channel Broadcaster Notification Hub</span>
            </h3>
            <p className="text-xs text-slate-400">
              Send mass platform announcements, push alerts, emails, and Telegram updates to selected user tiers.
            </p>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Broadcast Announcement Title</label>
              <input
                type="text"
                value={broadcastTitle}
                onChange={(e) => setBroadcastTitle(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Target Audience</label>
              <select
                value={broadcastTarget}
                onChange={(e) => setBroadcastTarget(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
              >
                <option value="ALL_USERS">All Platform Users (142,850)</option>
                <option value="EMPLOYERS_ONLY">Employers & Recruiters (3,120)</option>
                <option value="JOBSEEKERS_ONLY">JobSeekers Only (138,500)</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Broadcast Message Content</label>
              <textarea
                rows={4}
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white"
              ></textarea>
            </div>

            <button
              onClick={handleSendBroadcast}
              className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-lg transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Dispatch Mass Broadcast Now</span>
            </button>

            {broadcastStatus && (
              <div className="p-3 bg-emerald-950/40 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs">
                {broadcastStatus}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 11: SECURITY OPERATIONS CENTER (SOC) */}
      {activeTab === "SECURITY_SOC" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-400" />
              <span>Security Operations Center (SOC) Audit Logs</span>
            </h3>
            <p className="text-xs text-slate-400">
              Live inspection of IP rate-limit blocks, 2FA logins, WAF rules, and intrusion prevention events.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {socLogs.map((log) => (
              <div key={log.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-[10px]">{log.timestamp} • IP: {log.ip}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] ${
                      log.severity === "CRITICAL"
                        ? "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                        : log.severity === "WARNING"
                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                        : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                    }`}
                  >
                    {log.severity}
                  </span>
                </div>
                <h4 className="text-white font-bold">{log.action}</h4>
                <p className="text-slate-400 text-[11px]">{log.details}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 13: POSTGRESQL DDL SCHEMA */}
      {activeTab === "DB_DDL" && (
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-rose-400" />
            <span>Admin System PostgreSQL DDL Architecture</span>
          </h3>

          <pre className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto leading-relaxed">
{`-- KARYAB AI ENTERPRISE ADMIN SYSTEM POSTGRESQL DDL SCHEMA

CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) CHECK (role IN ('SUPER_ADMIN', 'PLATFORM_ADMIN', 'CONTENT_MODERATOR', 'FINANCE_ADMIN', 'SECURITY_ADMIN')),
  two_factor_enabled BOOLEAN DEFAULT true,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE security_audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45) NOT NULL,
  action VARCHAR(255) NOT NULL,
  severity VARCHAR(20) CHECK (severity IN ('INFO', 'WARNING', 'CRITICAL')),
  user_agent TEXT,
  details TEXT
);

CREATE TABLE system_broadcasts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  target_group VARCHAR(50) DEFAULT 'ALL_USERS',
  recipient_count INT DEFAULT 0,
  dispatched_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);`}
          </pre>
        </div>
      )}
    </div>
  );
};
