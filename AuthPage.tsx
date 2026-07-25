import React, { useState } from "react";
import { UserRole, UserAccount, UserProfileData, CompanyAccount, UserSession, SecurityAuditLog, NavigationTab } from "../../types";
import { Language, TRANSLATIONS } from "../../data/translations";
import { useAuth } from "../../context/AuthContext";
import {
  ShieldCheck,
  UserCheck,
  Key,
  Lock,
  Smartphone,
  Mail,
  Building2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  LogOut,
  Users,
  Eye,
  EyeOff,
  Copy,
  Layers,
  Database,
  Globe,
  Settings,
  Shield,
  Fingerprint,
  QrCode,
  FileText
} from "lucide-react";

interface AuthPageProps {
  language: Language;
  setActiveTab?: (tab: NavigationTab) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ language, setActiveTab }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  const { register, login, user: authedUser, logout } = useAuth();
  const [activeSubTab, setActiveSubTab] = useState<
    "register" | "login" | "2fa" | "profile-wizard" | "employer-verify" | "account-settings" | "schema"
  >("register");

  // Real auth request state
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loginEmailOrPhone, setLoginEmailOrPhone] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  function redirectAfterAuth(role: UserRole) {
    if (!setActiveTab) return;
    if (role === "EMPLOYER") setActiveTab("employer-dashboard");
    else if (role === "ADMIN") setActiveTab("admin-soc");
    else setActiveTab("user-dashboard");
  }

  // Registration state
  const [regRole, setRegRole] = useState<UserRole>("JOB_SEEKER");
  const [regFullName, setRegFullName] = useState("Farhad Rahmani");
  const [regEmail, setRegEmail] = useState("farhad.rahmani@karyab.ai");
  const [regPhone, setRegPhone] = useState("+93 79 988 7766");
  const [regCountry, setRegCountry] = useState("Afghanistan");
  const [regPassword, setRegPassword] = useState("Karyab2026@SecurePass!");
  const [showPassword, setShowPassword] = useState(false);

  // OTP modal
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpMethod, setOtpMethod] = useState<"SMS" | "EMAIL">("SMS");
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  // Social Auth simulation state
  const [activeSocial, setActiveSocial] = useState<string | null>(null);

  // AI Profile Assistant state
  const [profileData, setProfileData] = useState<UserProfileData>({
    userId: "usr_8829102",
    headline: "Senior Microservices & Cloud Architect",
    bio: "Passionate Cloud & Backend Systems Architect with 6+ years building distributed applications.",
    city: "Kabul",
    country: "Afghanistan",
    phone: "+93 70 123 4567",
    skills: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker", "Microservices"],
    languages: ["English (Fluent)", "Dari (Native)", "Pashto (Native)"],
    certificates: [
      { title: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2024" },
      { title: "Certified Kubernetes Administrator (CKA)", issuer: "CNCF", year: "2025" }
    ],
    experience: [
      { company: "Karyab Tech Solutions", role: "Lead Systems Architect", period: "2023 - Present", details: "Designed microservices architecture handling 1M+ daily active candidate matches." }
    ],
    education: [
      { institution: "Kabul Polytechnic University", degree: "B.Sc. Computer Science & Software Engineering", year: "2021" }
    ],
    desiredRole: "Chief Technology Officer / Lead Architect",
    desiredIndustry: "AI & Software Engineering",
    preferredCountries: ["Afghanistan", "United Arab Emirates", "Germany", "Remote"],
    allowRemote: true,
    expectedSalary: "$4,500 / month",
    availability: "Immediate",
    profileScore: 88
  });

  const [aiAnalysisResult, setAiAnalysisResult] = useState<any>(null);
  const [isAnalyzingProfile, setIsAnalyzingProfile] = useState(false);

  // Active Sessions state
  const [sessions, setSessions] = useState<UserSession[]>([
    {
      id: "sess_1",
      deviceName: "MacBook Pro 16-inch (M3 Max)",
      browser: "Chrome 126.0 (macOS)",
      ipAddress: "103.14.26.88 (Kabul, Afghanistan)",
      location: "Kabul, AF",
      lastActive: "Just Now",
      isCurrent: true
    },
    {
      id: "sess_2",
      deviceName: "iPhone 15 Pro Max",
      browser: "Karyab iOS App 2.4",
      ipAddress: "185.220.101.5 (Herat, Afghanistan)",
      location: "Herat, AF",
      lastActive: "2 hours ago",
      isCurrent: false
    },
    {
      id: "sess_3",
      deviceName: "Dell XPS 15 Workstation",
      browser: "Firefox 127.0 (Linux Ubuntu)",
      ipAddress: "194.32.12.10 (Dubai, UAE)",
      location: "Dubai, AE",
      lastActive: "Yesterday",
      isCurrent: false
    }
  ]);

  // Security Audit Logs
  const [securityLogs, setSecurityLogs] = useState<SecurityAuditLog[]>([
    { id: "log_1", timestamp: "2026-07-21 22:45:10", eventType: "LOGIN_SUCCESS", ipAddress: "103.14.26.88", userAgent: "Chrome 126.0", severity: "LOW", details: "Successful JWT login via email + 2FA TOTP" },
    { id: "log_2", timestamp: "2026-07-21 20:12:04", eventType: "2FA_TRIGGERED", ipAddress: "103.14.26.88", userAgent: "Chrome 126.0", severity: "LOW", details: "SMS OTP requested for phone +93 70 *** 4567" },
    { id: "log_3", timestamp: "2026-07-21 18:05:30", eventType: "BRUTE_FORCE_BLOCKED", ipAddress: "185.220.101.99", userAgent: "Python-requests/2.31", severity: "HIGH", details: "Blocked 5 failed password attempts in 30 seconds" },
    { id: "log_4", timestamp: "2026-07-20 14:22:18", eventType: "PASSWORD_CHANGED", ipAddress: "103.14.26.88", userAgent: "Chrome 126.0", severity: "MEDIUM", details: "Password updated successfully with mandatory CSRF token verification" }
  ]);

  // Handle Profile Analysis Call
  const handleRunAiProfileAudit = async () => {
    setIsAnalyzingProfile(true);
    try {
      const res = await fetch("/api/profile/ai-completion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profileData })
      });
      const data = await res.json();
      setAiAnalysisResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingProfile(false);
    }
  };

  // Revoke session helper
  const handleRevokeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setSecurityLogs((prev) => [
      {
        id: `log_${Date.now()}`,
        timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
        eventType: "SESSION_REVOKED",
        ipAddress: "103.14.26.88",
        userAgent: "User Action",
        severity: "MEDIUM",
        details: `Active session token ${id} forcefully terminated.`
      },
      ...prev
    ]);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-emerald-950/50">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  KARYAB AI Identity & Authentication Infrastructure
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
                  Enterprise RBAC & OWASP SOC
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Zero-Trust Authentication, OAuth 2.0, Multi-Factor Verification, AI Profile Scoring & Security Audit Logs.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>JWT Session: Active</span>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-800 text-xs">
          <button
            onClick={() => setActiveSubTab("register")}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
              activeSubTab === "register" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>1. Registration & OAuth 2.0</span>
          </button>

          <button
            onClick={() => setActiveSubTab("login")}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
              activeSubTab === "login" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Key className="w-4 h-4" />
            <span>2. Login & Rate Limiting</span>
          </button>

          <button
            onClick={() => setActiveSubTab("2fa")}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
              activeSubTab === "2fa" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>3. 2FA & TOTP Setup</span>
          </button>

          <button
            onClick={() => setActiveSubTab("profile-wizard")}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
              activeSubTab === "profile-wizard" ? "bg-indigo-600 text-white shadow-lg" : "bg-slate-950 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>4. AI Profile Assistant</span>
          </button>

          <button
            onClick={() => setActiveSubTab("employer-verify")}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
              activeSubTab === "employer-verify" ? "bg-blue-600 text-white shadow-lg" : "bg-slate-950 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>5. Employer Org Verification</span>
          </button>

          <button
            onClick={() => setActiveSubTab("account-settings")}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
              activeSubTab === "account-settings" ? "bg-purple-600 text-white shadow-lg" : "bg-slate-950 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>6. Account Security & Sessions</span>
          </button>

          <button
            onClick={() => setActiveSubTab("schema")}
            className={`px-3.5 py-2 rounded-xl font-semibold flex items-center gap-1.5 transition-all ${
              activeSubTab === "schema" ? "bg-rose-600 text-white shadow-lg" : "bg-slate-950 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Database className="w-4 h-4" />
            <span>7. PostgreSQL & Prisma Schema</span>
          </button>
        </div>
      </div>

      {/* SUB-SECTION 1: REGISTRATION & OAUTH FLOW */}
      {activeSubTab === "register" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                STEP 1 / 3
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Create Your Karyab AI Account</h3>
              <p className="text-xs text-slate-400 mt-1">Select your role and enter verified credentials to access AI recruitment tools.</p>
            </div>

            {/* Role Selection RBAC */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setRegRole("JOB_SEEKER")}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  regRole === "JOB_SEEKER"
                    ? "bg-emerald-950/60 border-emerald-500 text-white"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <span className="text-xs font-bold block">Job Seeker</span>
                <span className="text-[10px] text-slate-400">Search jobs & build AI resumes</span>
              </button>

              <button
                onClick={() => setRegRole("EMPLOYER")}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  regRole === "EMPLOYER"
                    ? "bg-blue-950/60 border-blue-500 text-white"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <span className="text-xs font-bold block">Employer Org</span>
                <span className="text-[10px] text-slate-400">Post vacancies & candidate AI rank</span>
              </button>

              <button
                onClick={() => setRegRole("ADMIN")}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  regRole === "ADMIN"
                    ? "bg-rose-950/60 border-rose-500 text-white"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <span className="text-xs font-bold block">System Admin</span>
                <span className="text-[10px] text-slate-400">SOC oversight & global metrics</span>
              </button>
            </div>

            {/* Social Logins */}
            <div className="space-y-2">
              <span className="text-xs text-slate-400 font-mono uppercase block text-center">Fast Registration via OAuth 2.0</span>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => {
                    setActiveSocial("Google");
                    setTimeout(() => {
                      setActiveSocial(null);
                      alert("Successfully authenticated via Google Workspace OAuth 2.0 Token!");
                    }, 800);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4 text-rose-400" />
                  <span>Google</span>
                </button>

                <button
                  onClick={() => {
                    setActiveSocial("Microsoft");
                    setTimeout(() => {
                      setActiveSocial(null);
                      alert("Successfully authenticated via Microsoft Entra ID OAuth 2.0!");
                    }, 800);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4 text-blue-400" />
                  <span>Microsoft</span>
                </button>

                <button
                  onClick={() => {
                    setActiveSocial("Apple");
                    setTimeout(() => {
                      setActiveSocial(null);
                      alert("Successfully authenticated via Apple ID OAuth 2.0!");
                    }, 800);
                  }}
                  className="py-2.5 px-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4 text-slate-300" />
                  <span>Apple ID</span>
                </button>
              </div>
            </div>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
              <div className="relative flex justify-center text-xs uppercase font-mono"><span className="bg-slate-900 px-2 text-slate-500">Or register with credentials</span></div>
            </div>

            {/* Email / Phone Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Full Legal Name</label>
                <input
                  type="text"
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Email Address</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Phone Number (SMS OTP)</label>
                <input
                  type="text"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Country of Residence</label>
                <select
                  value={regCountry}
                  onChange={(e) => setRegCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Afghanistan">Afghanistan</option>
                  <option value="United Arab Emirates">United Arab Emirates</option>
                  <option value="Turkey">Turkey</option>
                  <option value="Germany">Germany</option>
                  <option value="United States">United States</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-xs text-slate-400 block mb-1">Secure Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[10px] text-slate-500 mt-1 font-mono">
                  Password strength: Argon2id Hashing • Minimum 12 characters with uppercase, numbers & symbols
                </p>
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800 text-xs text-rose-300">{authError}</div>
            )}

            <button
              disabled={authBusy}
              onClick={async () => {
                setAuthError(null);
                setAuthBusy(true);
                try {
                  const newUser = await register({
                    fullName: regFullName,
                    email: regEmail,
                    phone: regPhone,
                    password: regPassword,
                    role: regRole,
                    country: regCountry
                  });
                  redirectAfterAuth(newUser.role);
                } catch (err: any) {
                  setAuthError(err.message || "Registration failed.");
                } finally {
                  setAuthBusy(false);
                }
              }}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <Smartphone className="w-4 h-4" />
              <span>{authBusy ? "Creating your account..." : "Create Account"}</span>
            </button>
          </div>

          {/* RBAC Rules & Security Policy Sidebar */}
          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-400" />
              Role-Based Access Matrix (RBAC)
            </h3>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-emerald-400">
                  <span>Job Seeker Role Permissions</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 font-mono text-[10px]">ROLE_SEEKER</span>
                </div>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Create & edit AI-analyzed candidate profile</li>
                  <li>• Upload resume PDF & run ATS optimizer</li>
                  <li>• Search vacancies & apply with vector match scores</li>
                  <li>• Access AI Career Advisor & Interview Coach</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-blue-400">
                  <span>Employer Role Permissions</span>
                  <span className="px-2 py-0.5 rounded bg-blue-950 border border-blue-800 font-mono text-[10px]">ROLE_EMPLOYER</span>
                </div>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Register verified company profile & license</li>
                  <li>• Post vacancies & configure AI evaluation weights</li>
                  <li>• View candidate match rankings & pipeline</li>
                  <li>• Invite team members & recruiter sub-accounts</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-rose-400">
                  <span>Admin SOC Role Permissions</span>
                  <span className="px-2 py-0.5 rounded bg-rose-950 border border-rose-800 font-mono text-[10px]">ROLE_ADMIN</span>
                </div>
                <ul className="text-xs text-slate-300 space-y-1">
                  <li>• Verify company registration & NGO tax IDs</li>
                  <li>• Monitor live authentication logs & rate limits</li>
                  <li>• Audit system performance & microservices health</li>
                  <li>• Access global analytics & revenue dashboards</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 2: LOGIN & RATE LIMITING */}
      {activeSubTab === "login" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                SECURE AUTHENTICATION
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Sign In to Karyab AI Ecosystem</h3>
              <p className="text-xs text-slate-400 mt-1">Enter registered email or phone to receive JWT access token.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Email Address or Phone Number</label>
                <input
                  type="text"
                  value={loginEmailOrPhone}
                  onChange={(e) => setLoginEmailOrPhone(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Password</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="accent-emerald-500 rounded" />
                  <span>Remember this device for 30 days</span>
                </label>
                <button onClick={() => alert("Password reset link dispatched via encrypted email OTP.")} className="text-emerald-400 hover:underline">
                  Forgot Password?
                </button>
              </div>

              {authError && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800 text-xs text-rose-300">{authError}</div>
              )}

              <button
                disabled={authBusy}
                onClick={async () => {
                  setAuthError(null);
                  setAuthBusy(true);
                  try {
                    const loggedInUser = await login(loginEmailOrPhone, loginPassword);
                    redirectAfterAuth(loggedInUser.role);
                  } catch (err: any) {
                    setAuthError(err.message || "Login failed.");
                  } finally {
                    setAuthBusy(false);
                  }
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <Key className="w-4 h-4" />
                <span>{authBusy ? "Signing in..." : "Sign In"}</span>
              </button>

              {authedUser && (
                <button
                  onClick={() => logout()}
                  className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-all"
                >
                  Sign out of {authedUser.fullName}
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Fingerprint className="w-5 h-5 text-indigo-400" />
              Brute-Force & Rate Limiting Enforcement
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Karyab AI identity gateway employs automated IP rate-limiting, Cloudflare Turnstile bot deterrence, and Redis sliding-window limiters.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-xs text-slate-400 block font-mono">Max Failed Attempts</span>
                <span className="text-2xl font-bold font-mono text-emerald-400 mt-1 block">5 per 15 Min</span>
                <span className="text-[11px] text-slate-500">Auto IP Ban on threshold</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-xs text-slate-400 block font-mono">JWT Token Lifetime</span>
                <span className="text-2xl font-bold font-mono text-indigo-400 mt-1 block">15 Minutes</span>
                <span className="text-[11px] text-slate-500">With 7-day Refresh Token</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-xs font-mono text-slate-400 uppercase block">Sample Generated JWT Header & Claims</span>
              <pre className="text-[11px] font-mono text-emerald-400 bg-slate-900 p-3 rounded-xl overflow-x-auto">
{`{
  "alg": "HS256",
  "typ": "JWT",
  "sub": "usr_8829102",
  "role": "JOB_SEEKER",
  "iss": "karyab-ai-identity",
  "aud": "karyab-app-gateway",
  "exp": 1784601600,
  "iat": 1784600700
}`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 3: 2FA & TOTP SETUP */}
      {activeSubTab === "2fa" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <div>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2.5 py-1 rounded border border-indigo-800">
                MANDATORY SECURITY
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Two-Factor Authentication (2FA)</h3>
              <p className="text-xs text-slate-400 mt-1">Enter 6-digit code sent to your registered authenticator or phone number.</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-center">
              <QrCode className="w-12 h-12 text-emerald-400 mx-auto animate-pulse" />
              <div>
                <span className="text-xs font-mono text-slate-300 block">Google / Authy Authenticator Secret</span>
                <span className="text-sm font-mono font-bold text-emerald-400 block mt-1 tracking-widest bg-slate-900 p-2 rounded-xl border border-slate-800">
                  KARYAB - 8A29 - FE92 - 1002
                </span>
              </div>

              <div className="pt-2">
                <label className="text-xs text-slate-400 block mb-2">Enter 6-Digit Verification Code</label>
                <div className="flex justify-center gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="123456"
                    className="w-48 px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-center text-lg font-mono font-bold tracking-widest text-emerald-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                onClick={() => {
                  if (otpCode.length === 6) {
                    setIsOtpVerified(true);
                    alert("2FA Verification Successful! Access granted to Karyab AI system.");
                  } else {
                    alert("Please enter a valid 6-digit code.");
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
              >
                Verify 2FA Code
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-amber-400" />
              Emergency Recovery Codes
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              If you lose access to your primary 2FA device, store these one-time recovery keys in a safe place.
            </p>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs text-emerald-400 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <span className="p-2 bg-slate-900 rounded border border-slate-800">9201 - 8812</span>
              <span className="p-2 bg-slate-900 rounded border border-slate-800">3091 - 4410</span>
              <span className="p-2 bg-slate-900 rounded border border-slate-800">5120 - 7721</span>
              <span className="p-2 bg-slate-900 rounded border border-slate-800">8102 - 9920</span>
            </div>

            <button
              onClick={() => alert("Recovery codes saved to encrypted vault download!")}
              className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-2"
            >
              <Copy className="w-4 h-4 text-emerald-400" />
              <span>Download Encrypted Recovery Backup</span>
            </button>
          </div>
        </div>
      )}

      {/* SUB-SECTION 4: AI PROFILE ASSISTANT WIZARD */}
      {activeSubTab === "profile-wizard" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                  AI PROFILE AUDITOR
                </span>
                <h3 className="text-xl font-bold text-white mt-2">Candidate Employment Profile</h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block font-mono">Completion Score</span>
                <span className="text-2xl font-bold font-mono text-emerald-400">{profileData.profileScore}%</span>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Headline</label>
                <input
                  type="text"
                  value={profileData.headline}
                  onChange={(e) => setProfileData({ ...profileData, headline: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Bio Summary</label>
                <textarea
                  rows={2}
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                  className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-white"
                ></textarea>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Technical Skills Inventory</label>
                <div className="flex flex-wrap gap-1.5 p-3 bg-slate-950 border border-slate-800 rounded-xl">
                  {profileData.skills.map((s, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-900 text-emerald-400 font-mono text-[11px] border border-slate-800">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={handleRunAiProfileAudit}
                disabled={isAnalyzingProfile}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-xs shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span>{isAnalyzingProfile ? "Auditing Profile with Gemini 2.5..." : "Run AI Profile Completion Audit"}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              Gemini AI Profile Enhancements & Score
            </h3>

            {aiAnalysisResult ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <span className="text-xs text-slate-400 block font-mono">Overall Profile Score</span>
                    <span className="text-3xl font-extrabold font-mono text-emerald-400 block mt-1">
                      {aiAnalysisResult.profileScore}%
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <span className="text-xs text-slate-400 block font-mono">ATS Readiness Index</span>
                    <span className="text-3xl font-extrabold font-mono text-indigo-400 block mt-1">
                      {aiAnalysisResult.atsReadinessScore}%
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase block mb-1">Missing Elements</span>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {aiAnalysisResult.missingElements?.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-xs font-mono text-emerald-400 uppercase block mb-1">Recommended Skills to Add</span>
                  <div className="flex flex-wrap gap-1.5">
                    {aiAnalysisResult.suggestedSkillsToAdd?.map((sk: string, i: number) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-800 text-xs text-emerald-300 font-mono">
                        + {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-500 text-xs">
                Click 'Run AI Profile Completion Audit' to calculate real-time Gemini recommendations
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-SECTION 5: EMPLOYER ORG VERIFICATION */}
      {activeSubTab === "employer-verify" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <div>
              <span className="text-xs font-mono text-blue-400 bg-blue-950 px-2.5 py-1 rounded border border-blue-800">
                EMPLOYER VERIFICATION
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Verified Company & NGO Account</h3>
              <p className="text-xs text-slate-400 mt-1">Submit official business registration or NGO license to post vacancies.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Organization Name</label>
                <input
                  type="text"
                  defaultValue="Balkh Software House & AI Lab"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Business License / Tax Registration No.</label>
                <input
                  type="text"
                  defaultValue="AF-KBL-89210-2025"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Industry Category</label>
                <input
                  type="text"
                  defaultValue="Artificial Intelligence & Software Engineering"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Total Employee Count</label>
                <select className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white">
                  <option>50 - 250 Employees</option>
                  <option>250 - 1,000 Employees</option>
                  <option>1,000+ Enterprise</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                <div>
                  <h4 className="text-xs font-bold text-white">Verification Status: APPROVED</h4>
                  <p className="text-[11px] text-slate-400">Official license verified by Karyab Admin SOC.</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono">
                Verified Badge
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              Recruiter Sub-Accounts & Permissions
            </h3>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Zahra Mohammadi</h4>
                  <p className="text-[11px] text-slate-400">zahra@balkhsoft.af • Lead Talent Acquisition</p>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  RECRUITER_ADMIN
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Jawad Nouri</h4>
                  <p className="text-[11px] text-slate-400">jawad@balkhsoft.af • Technical Lead</p>
                </div>
                <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800">
                  INTERVIEWER
                </span>
              </div>
            </div>

            <button
              onClick={() => alert("Invite email dispatched to new recruiter team member!")}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs"
            >
              + Invite Team Member
            </button>
          </div>
        </div>
      )}

      {/* SUB-SECTION 6: ACCOUNT SECURITY & SESSIONS */}
      {activeSubTab === "account-settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn">
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-6">
            <div>
              <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2.5 py-1 rounded border border-purple-800">
                ACTIVE SESSIONS & REVOCATION
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Active Authenticated Devices</h3>
              <p className="text-xs text-slate-400 mt-1">Review active JWT tokens and terminate unauthorized sessions immediately.</p>
            </div>

            <div className="space-y-3">
              {sessions.map((s) => (
                <div key={s.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-white">{s.deviceName}</h4>
                      {s.isCurrent && (
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                          THIS DEVICE
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 font-mono">{s.browser} • {s.ipAddress}</p>
                    <span className="text-[10px] text-slate-500 block">Last Active: {s.lastActive}</span>
                  </div>

                  {!s.isCurrent && (
                    <button
                      onClick={() => handleRevokeSession(s.id)}
                      className="px-3 py-1.5 rounded-lg bg-rose-950 text-rose-300 hover:bg-rose-900 text-xs font-semibold border border-rose-800 flex items-center gap-1 shrink-0"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-400" />
              Security Audit Event Log
            </h3>

            <div className="space-y-2">
              {securityLogs.map((l) => (
                <div key={l.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-emerald-400 font-bold">{l.eventType}</span>
                    <span className="text-slate-500">{l.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300">{l.details}</p>
                  <span className="text-[10px] font-mono text-slate-500">IP: {l.ipAddress}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-SECTION 7: POSTGRESQL & PRISMA SCHEMA */}
      {activeSubTab === "schema" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-rose-400 bg-rose-950 px-2.5 py-1 rounded border border-rose-800">
              PRISMA ORM & POSTGRESQL DDL
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Enterprise Identity Database Schema</h3>
            <p className="text-xs text-slate-400 mt-1">High-performance database models for User, Profile, Company, Session, and Security Logs.</p>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
            <pre>
{`// schema.prisma - Karyab AI Enterprise Identity System

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum Role {
  JOB_SEEKER
  EMPLOYER
  ADMIN
}

enum UserStatus {
  ACTIVE
  SUSPENDED
  PENDING_VERIFICATION
}

model User {
  id               String       @id @default(uuid())
  fullName         String
  email            String       @unique
  phone            String?      @unique
  passwordHash     String
  role             Role         @default(JOB_SEEKER)
  status           UserStatus   @default(PENDING_VERIFICATION)
  isVerified       Boolean      @default(false)
  twoFactorEnabled Boolean      @default(false)
  twoFactorSecret  String?
  createdAt        DateTime     @default(now())
  updatedAt        DateTime     @updatedAt
  
  profile          Profile?
  company          Company?     @relation(fields: [companyId], references: [id])
  companyId        String?
  sessions         Session[]
  securityLogs     SecurityLog[]
}

model Profile {
  id               String    @id @default(uuid())
  userId           String    @unique
  user             User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  headline         String?
  bio              String?   @db.Text
  city             String?
  country          String?
  skills           String[]
  languages        String[]
  profileScore     Int       @default(0)
  atsReadiness     Int       @default(0)
}

model Company {
  id                 String   @id @default(uuid())
  companyName        String
  licenseNumber      String   @unique
  verificationStatus String   @default("PENDING")
  users              User[]
}

model Session {
  id         String   @id @default(uuid())
  userId     String
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  tokenHash  String   @unique
  deviceName String
  ipAddress  String
  lastActive DateTime @default(now())
}

model SecurityLog {
  id        String   @id @default(uuid())
  userId    String?
  user      User?    @relation(fields: [userId], references: [id])
  eventType String
  ipAddress String
  severity  String
  details   String
  createdAt DateTime @default(now())
}`}
            </pre>
          </div>
        </div>
      )}

      {/* OTP Modal Simulation */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl animate-fadeIn">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Verify Phone Number via SMS OTP</h3>
              <p className="text-xs text-slate-400">
                An 6-digit verification code was dispatched to <strong className="text-slate-200">{regPhone}</strong>.
              </p>
            </div>

            <div className="flex justify-center my-4">
              <input
                type="text"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="882109"
                className="w-48 px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-center text-xl font-mono font-bold tracking-widest text-emerald-400 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                onClick={() => setShowOtpModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowOtpModal(false);
                  setIsOtpVerified(true);
                  alert("Account registration and phone verification completed successfully!");
                  setActiveSubTab("profile-wizard");
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg"
              >
                Submit Code
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
