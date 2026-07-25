import React, { useState } from "react";
import {
  AggregatedJob,
  JobAggregationSource,
  JobDeduplicationResult,
  JobQualityScoreResult,
  JobAlertConfig
} from "../../types";
import {
  Globe,
  Search,
  Filter,
  Sparkles,
  Layers,
  Database,
  ShieldCheck,
  Bell,
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Building2,
  MapPin,
  DollarSign,
  Clock,
  Cpu,
  Bookmark,
  Share2,
  FileText,
  UserCheck,
  Activity,
  Server,
  Code2,
  Check,
  Send,
  MessageSquare,
  Smartphone,
  Mail,
  ChevronRight,
  BarChart3,
  ListFilter
} from "lucide-react";

import { Language, TRANSLATIONS } from "../../data/translations";

interface AiJobAggregationPageProps {
  language?: Language;
}

export const AiJobAggregationPage: React.FC<AiJobAggregationPageProps> = ({ language = "en" }) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const isRtl = t.dir === "rtl";
  // Navigation Sub-Tabs
  const [activeTab, setActiveTab] = useState<
    | "aggregated-search"
    | "job-sources"
    | "deduplication"
    | "quality-auditor"
    | "job-alerts"
    | "system-architecture"
    | "db-schema"
  >("aggregated-search");

  // Tab 1: Search & Filter State
  const [searchQuery, setSearchQuery] = useState("Software Engineer");
  const [locationFilter, setLocationFilter] = useState("Kabul / Remote");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [minQualityScore, setMinQualityScore] = useState(80);

  const [aggregatedJobs, setAggregatedJobs] = useState<AggregatedJob[]>([
    {
      id: "agg_job_101",
      title: "Senior Full Stack & AI Systems Engineer",
      companyName: "UNHCR Regional Mission & IRC",
      location: "Kabul, Afghanistan / Remote",
      country: "Afghanistan",
      isRemote: true,
      employmentType: "FULL_TIME",
      salaryRange: "$2,800 - $4,200 / month",
      experienceLevel: "SENIOR",
      requiredSkills: ["Node.js", "TypeScript", "PostgreSQL", "Gemini AI API", "Docker"],
      description: "Lead the cloud modernization of humanitarian tracking platforms across South Asia and Middle East. Architect scalable microservices and real-time database synchronization.",
      sourceName: "ACBAR Humanitarian Jobs",
      sourceUrl: "https://acbar.org/job/101",
      qualityScore: 98,
      postedAt: "2 Hours Ago",
      originalSourcesCount: 3,
      otherSources: ["Jobs.af", "UN Careers"]
    },
    {
      id: "agg_job_102",
      title: "Remote Senior React & TypeScript Frontend Architect",
      companyName: "Remote Tech Partners Global",
      location: "Remote Worldwide",
      country: "Remote",
      isRemote: true,
      employmentType: "REMOTE",
      salaryRange: "$4,500 - $6,500 / month",
      experienceLevel: "LEAD",
      requiredSkills: ["React", "TypeScript", "Tailwind CSS", "Redux", "GraphQL"],
      description: "Build high-concurrency enterprise interfaces, optimized state management, and localized RTL accessibility components.",
      sourceName: "RemoteOK",
      sourceUrl: "https://remoteok.com/job/202",
      qualityScore: 95,
      postedAt: "4 Hours Ago",
      originalSourcesCount: 2,
      otherSources: ["LinkedIn Jobs"]
    },
    {
      id: "agg_job_103",
      title: "Financial Compliance Specialist - Grant Audit",
      companyName: "UN World Food Programme (WFP)",
      location: "Kabul / Herat",
      country: "Afghanistan",
      isRemote: false,
      employmentType: "CONTRACT",
      salaryRange: "$2,200 - $3,200 / month",
      experienceLevel: "MID",
      requiredSkills: ["Grant Accounting", "IFRS", "NGO Audit", "SAP ERP"],
      description: "Oversee donor grant disbursement, compliance reporting, and field financial tracking for humanitarian logistics.",
      sourceName: "Jobs.af",
      sourceUrl: "https://jobs.af/job/303",
      qualityScore: 92,
      postedAt: "6 Hours Ago",
      originalSourcesCount: 1,
      otherSources: []
    },
    {
      id: "agg_job_104",
      title: "Cloud Infrastructure & Cybersecurity Architect",
      companyName: "Afghan Telecom & Enterprise Partner",
      location: "Kabul, Afghanistan",
      country: "Afghanistan",
      isRemote: false,
      employmentType: "FULL_TIME",
      salaryRange: "$1,800 - $2,800 / month",
      experienceLevel: "SENIOR",
      requiredSkills: ["PostgreSQL", "Linux Admin", "Kubernetes", "ISO 27001"],
      description: "Manage core telecom data center infrastructure, threat monitoring, and high-availability server operations.",
      sourceName: "Wazifa Jobs",
      sourceUrl: "https://wazifa.af/job/404",
      qualityScore: 89,
      postedAt: "1 Day Ago",
      originalSourcesCount: 1,
      otherSources: []
    }
  ]);

  // Tab 2: Sources State
  const [sourcesList, setSourcesList] = useState<JobAggregationSource[]>([
    {
      id: "src_1",
      sourceName: "Jobs.af Portal Connector",
      category: "AFGHANISTAN_PORTAL",
      connectorType: "XML_FEED",
      syncFrequency: "HOURLY",
      lastSyncAt: "Just Now",
      activeJobsCount: 1240,
      healthStatus: "HEALTHY",
      sourceUrl: "https://jobs.af/api/v1/feed"
    },
    {
      id: "src_2",
      sourceName: "ACBAR Humanitarian NGO Jobs",
      category: "INTL_NGO",
      connectorType: "REST_API",
      syncFrequency: "EVERY_6_HOURS",
      lastSyncAt: "15 Mins Ago",
      activeJobsCount: 890,
      healthStatus: "HEALTHY",
      sourceUrl: "https://acbar.org/jobs/api"
    },
    {
      id: "src_3",
      sourceName: "UN Careers & UNDP Portal",
      category: "INTL_NGO",
      connectorType: "REST_API",
      syncFrequency: "HOURLY",
      lastSyncAt: "30 Mins Ago",
      activeJobsCount: 3120,
      healthStatus: "HEALTHY",
      sourceUrl: "https://careers.un.org/feed"
    },
    {
      id: "src_4",
      sourceName: "RemoteOK Global Tech Feed",
      category: "REMOTE_PLATFORM",
      connectorType: "JSON_FEED",
      syncFrequency: "HOURLY",
      lastSyncAt: "Just Now",
      activeJobsCount: 4500,
      healthStatus: "HEALTHY",
      sourceUrl: "https://remoteok.com/api"
    },
    {
      id: "src_5",
      sourceName: "LinkedIn Jobs Partner Integration",
      category: "GLOBAL_TECH",
      connectorType: "REST_API",
      syncFrequency: "HOURLY",
      lastSyncAt: "45 Mins Ago",
      activeJobsCount: 12400,
      healthStatus: "HEALTHY",
      sourceUrl: "https://api.linkedin.com/v2/jobs"
    }
  ]);

  // Tab 3: Deduplication State
  const [dedupResult, setDedupResult] = useState<JobDeduplicationResult | null>({
    originalCount: 12,
    uniqueCount: 8,
    duplicatesRemoved: 4,
    mergedSourcesSummary: [
      {
        title: "Senior Full Stack Engineer (UNHCR Project)",
        matchedSources: ["Jobs.af", "ACBAR", "Wazifa"]
      },
      {
        title: "Grant Financial Audit Officer",
        matchedSources: ["UN Careers", "ACBAR"]
      }
    ],
    canonicalJobs: [
      {
        id: "canon_101",
        title: "Senior Full Stack & AI Systems Engineer",
        companyName: "UNHCR Regional Mission & IRC",
        location: "Kabul, Afghanistan / Remote",
        country: "Afghanistan",
        isRemote: true,
        employmentType: "FULL_TIME",
        salaryRange: "$2,800 - $4,200 / month",
        experienceLevel: "SENIOR",
        requiredSkills: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
        description: "Unified canonical record merged from 3 raw postings.",
        sourceName: "ACBAR (Primary Source)",
        sourceUrl: "https://acbar.org/job/canon_101",
        qualityScore: 98,
        postedAt: "Just Now",
        originalSourcesCount: 3,
        otherSources: ["Jobs.af", "Wazifa"]
      }
    ]
  });

  // Tab 4: Quality Auditor State
  const [selectedAuditJob, setSelectedAuditJob] = useState<JobQualityScoreResult | null>({
    jobId: "agg_job_101",
    overallQualityScore: 98,
    breakdown: {
      sourceReliability: 30, // /30
      descriptionCompleteness: 29, // /30
      freshnessScore: 20, // /20
      compensationTransparency: 19 // /20
    },
    isSpamRisk: false,
    isExpired: false,
    confidenceScore: 99,
    recommendationNote: "Verified authentic vacancy from trusted UNHCR humanitarian partner with clear salary & skill specifications."
  });

  // Tab 5: Job Alerts Config State
  const [alertKeywords, setAlertKeywords] = useState("Software Engineer, Node.js, Remote");
  const [alertCategory, setAlertCategory] = useState("Technology");
  const [alertLocation, setAlertLocation] = useState("Remote / Afghanistan");
  const [alertMinSalary, setAlertMinSalary] = useState(2000);
  const [alertChannels, setAlertChannels] = useState({
    email: true,
    mobilePush: true,
    telegram: true
  });
  const [alertCreatedSuccess, setAlertCreatedSuccess] = useState(false);

  // Loading States
  const [isSyncingSources, setIsSyncingSources] = useState(false);
  const [isSearchingJobs, setIsSearchingJobs] = useState(false);
  const [isDeduplicating, setIsDeduplicating] = useState(false);
  const [isAuditingQuality, setIsAuditingQuality] = useState(false);

  // Handlers
  const handleTriggerSync = async () => {
    setIsSyncingSources(true);
    try {
      const res = await fetch("/api/jobs/aggregate-sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourceCategories: ["AFGHANISTAN_PORTAL", "INTL_NGO", "REMOTE_PLATFORM"] })
      });
      const data = await res.json();
      if (data.sources) {
        setSourcesList(data.sources);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSyncingSources(false);
    }
  };

  const handleSearchAggregated = async () => {
    setIsSearchingJobs(true);
    try {
      const res = await fetch("/api/jobs/search-aggregated", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: searchQuery,
          location: locationFilter,
          category: categoryFilter,
          isRemote: remoteOnly,
          minQualityScore
        })
      });
      const data = await res.json();
      if (data.jobs) {
        setAggregatedJobs(data.jobs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearchingJobs(false);
    }
  };

  const handleRunDeduplication = async () => {
    setIsDeduplicating(true);
    try {
      const res = await fetch("/api/jobs/deduplicate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
      });
      const data = await res.json();
      setDedupResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeduplicating(false);
    }
  };

  const handleCreateAlert = async () => {
    try {
      const res = await fetch("/api/jobs/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          queryKeywords: alertKeywords,
          category: alertCategory,
          location: alertLocation,
          minSalary: alertMinSalary,
          channels: alertChannels
        })
      });
      const data = await res.json();
      if (data.status === "ACTIVE") {
        setAlertCreatedSuccess(true);
        setTimeout(() => setAlertCreatedSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn font-sans">
      {/* Top Banner Header */}
      <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono font-semibold flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-cyan-300 animate-pulse" /> PART 8: GLOBAL JOB AGGREGATION ENGINE
              </span>
              <span className="text-xs font-mono text-slate-400">• Multi-Source Crawler & Semantic Search</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
              AI Job Aggregation Engine & Intelligent Search Platform
            </h1>
            <p className="text-xs lg:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Consolidating public vacancies across Afghan portals (Jobs.af, ACBAR, Wazifa), International NGOs (UN Careers, UNDP, WFP, IRC), and Global Tech platforms (RemoteOK, LinkedIn, Indeed) into a deduplicated, quality-audited semantic search engine.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleTriggerSync}
              disabled={isSyncingSources}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-cyan-600 via-teal-600 to-indigo-600 hover:opacity-90 text-white font-bold text-xs shadow-xl shadow-cyan-950/50 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 text-cyan-200 ${isSyncingSources ? "animate-spin" : ""}`} />
              <span>{isSyncingSources ? "Crawling & Syncing Sources..." : "Trigger Multi-Source Sync"}</span>
            </button>
          </div>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab("aggregated-search")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "aggregated-search" ? "bg-cyan-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Search className="w-3.5 h-3.5" /> 1. Aggregated Global Search Feed
          </button>

          <button
            onClick={() => setActiveTab("job-sources")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "job-sources" ? "bg-cyan-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> 2. Afghan & Global Source Connectors
          </button>

          <button
            onClick={() => setActiveTab("deduplication")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "deduplication" ? "bg-cyan-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Zap className="w-3.5 h-3.5" /> 3. AI Deduplication & Normalizer
          </button>

          <button
            onClick={() => setActiveTab("quality-auditor")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "quality-auditor" ? "bg-cyan-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> 4. Job Quality & Scam Auditor
          </button>

          <button
            onClick={() => setActiveTab("job-alerts")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "job-alerts" ? "bg-emerald-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Bell className="w-3.5 h-3.5" /> 5. Multi-Channel Alert Engine
          </button>

          <button
            onClick={() => setActiveTab("system-architecture")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "system-architecture" ? "bg-purple-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" /> 6. Vector Index & Pipeline Topology
          </button>

          <button
            onClick={() => setActiveTab("db-schema")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
              activeTab === "db-schema" ? "bg-rose-600 text-white shadow-lg" : "bg-slate-950 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Database className="w-3.5 h-3.5" /> 7. PostgreSQL DDL Schema
          </button>
        </div>
      </div>

      {/* SECTION 1: AGGREGATED GLOBAL SEARCH FEED */}
      {activeTab === "aggregated-search" && (
        <div className="space-y-6 animate-fadeIn">
          {/* Search Controls Card */}
          <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Search className="w-4 h-4 text-cyan-400" /> Natural Language & Multi-Filter Aggregated Search Engine
              </h3>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                12,840 Active Jobs Indexed
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
              <div className="md:col-span-5">
                <label className="text-slate-400 block mb-1 font-mono">Job Title or Keyword Search</label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Software Engineer, Grant Auditor, Python"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-500 font-mono"
                  />
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div className="md:col-span-3">
                <label className="text-slate-400 block mb-1 font-mono">Location Target</label>
                <div className="relative">
                  <input
                    type="text"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    placeholder="e.g. Kabul / Remote / International"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-cyan-500"
                  />
                  <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="text-slate-400 block mb-1 font-mono">Min Quality Score</label>
                <select
                  value={minQualityScore}
                  onChange={(e) => setMinQualityScore(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono"
                >
                  <option value={70}>70+ Score</option>
                  <option value={80}>80+ Score</option>
                  <option value={90}>90+ Premium Score</option>
                </select>
              </div>

              <div className="md:col-span-2 flex items-end">
                <button
                  onClick={handleSearchAggregated}
                  disabled={isSearchingJobs}
                  className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-1.5"
                >
                  <Search className="w-4 h-4" />
                  <span>{isSearchingJobs ? "Searching..." : "Search Engine"}</span>
                </button>
              </div>
            </div>

            {/* Remote Filter Checkbox */}
            <div className="flex items-center gap-3 pt-2 text-xs font-mono text-slate-300">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remoteOnly}
                  onChange={(e) => setRemoteOnly(e.target.checked)}
                  className="rounded border-slate-700 text-cyan-600 focus:ring-cyan-500 bg-slate-950"
                />
                <span>Remote Positions Only</span>
              </label>
            </div>
          </div>

          {/* Aggregated Jobs Listings Cards */}
          <div className="space-y-4">
            {aggregatedJobs.map((job) => (
              <div
                key={job.id}
                className="bg-slate-900 rounded-3xl p-6 border border-slate-800 space-y-4 hover:border-slate-700 transition-all shadow-lg"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 bg-cyan-950 text-cyan-400 text-[10px] font-mono font-bold rounded border border-cyan-800 flex items-center gap-1">
                        <Globe className="w-3 h-3" /> {job.sourceName}
                      </span>

                      {job.originalSourcesCount && job.originalSourcesCount > 1 && (
                        <span className="px-2.5 py-0.5 bg-indigo-950 text-indigo-300 text-[10px] font-mono font-bold rounded border border-indigo-800 flex items-center gap-1">
                          <Zap className="w-3 h-3 text-indigo-400" /> Deduplicated from {job.originalSourcesCount} Sources
                        </span>
                      )}

                      <span className="px-2.5 py-0.5 bg-emerald-950 text-emerald-400 text-[10px] font-mono font-bold rounded border border-emerald-800 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> {job.qualityScore}/100 Quality Score
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-white">{job.title}</h3>
                    <p className="text-xs text-slate-400 font-mono flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" /> {job.companyName} •{" "}
                      <MapPin className="w-3.5 h-3.5 text-slate-500" /> {job.location} •{" "}
                      <DollarSign className="w-3.5 h-3.5 text-slate-500" /> {job.salaryRange}
                    </p>
                  </div>

                  <div className="text-right space-y-1">
                    <span className="text-xs font-mono text-slate-400 block">{job.postedAt}</span>
                    <a
                      href={job.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:underline font-mono"
                    >
                      <span>Original Link</span> <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{job.description}</p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {job.requiredSkills.map((sk, i) => (
                      <span key={i} className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-slate-300 text-[10px] font-mono rounded-lg">
                        {sk}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5">
                      <Bookmark className="w-3.5 h-3.5" /> Save Job
                    </button>

                    <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-lg flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" /> 1-Click AI Apply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: AFGHAN & GLOBAL SOURCE CONNECTORS */}
      {activeTab === "job-sources" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                CONNECTOR PIPELINE MANAGEMENT
              </span>
              <h3 className="text-xl font-bold text-white mt-2">Aggregator Source Health & API Connectors</h3>
            </div>

            <button
              onClick={handleTriggerSync}
              disabled={isSyncingSources}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSources ? "animate-spin" : ""}`} />
              <span>{isSyncingSources ? "Syncing Sources..." : "Run Global Aggregation Crawl"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sourcesList.map((src) => (
              <div key={src.id} className="p-5 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-slate-900 text-cyan-300 rounded text-[10px] border border-slate-800">
                    {src.category}
                  </span>
                  <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 rounded text-[10px] border border-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {src.healthStatus}
                  </span>
                </div>

                <h4 className="font-bold text-white text-sm">{src.sourceName}</h4>

                <div className="space-y-1 text-slate-400 text-[11px]">
                  <p>Connector: <span className="text-slate-200">{src.connectorType}</span></p>
                  <p>Sync Cadence: <span className="text-slate-200">{src.syncFrequency}</span></p>
                  <p>Last Crawl: <span className="text-slate-200">{src.lastSyncAt}</span></p>
                  <p>Active Indexed Jobs: <span className="text-emerald-400 font-bold">{src.activeJobsCount.toLocaleString()}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: AI DEDUPLICATION & CANONICAL NORMALIZER */}
      {activeTab === "deduplication" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
              DUPLICATE DETECTION ENGINE
            </span>
            <h3 className="text-xl font-bold text-white mt-2">AI Cross-Source Deduplication & Merge Logic</h3>
            <p className="text-xs text-slate-400 mt-1">
              Identifies identical positions published across Jobs.af, ACBAR, Wazifa, UN Careers, and LinkedIn, keeping one clean canonical record with linked source origins.
            </p>
          </div>

          <button
            onClick={handleRunDeduplication}
            disabled={isDeduplicating}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-cyan-200" />
            <span>{isDeduplicating ? "Running Deduplication Pipeline..." : "Execute AI Deduplication Audit"}</span>
          </button>

          {dedupResult && (
            <div className="space-y-6 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-slate-400 block mb-1">Raw Postings Sampled</span>
                  <div className="text-2xl font-bold text-white">{dedupResult.originalCount} Raw Postings</div>
                </div>

                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-slate-400 block mb-1">Duplicates Detected & Merged</span>
                  <div className="text-2xl font-bold text-rose-400">{dedupResult.duplicatesRemoved} Duplicates Removed</div>
                </div>

                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-slate-400 block mb-1">Canonical Unique Jobs</span>
                  <div className="text-2xl font-bold text-emerald-400">{dedupResult.uniqueCount} Unique Jobs</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono text-slate-300 font-bold uppercase">Merged Cross-Source Match Log</h4>
                {dedupResult.mergedSourcesSummary.map((sum, i) => (
                  <div key={i} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <h5 className="font-bold text-white text-sm">{sum.title}</h5>
                      <span className="text-slate-400 font-mono text-[11px]">
                        Matched across sources: {sum.matchedSources.join(" • ")}
                      </span>
                    </div>

                    <span className="px-3 py-1 bg-emerald-950 text-emerald-400 font-mono font-bold text-[10px] rounded border border-emerald-800">
                      Unified into 1 Canonical Record
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: AI JOB QUALITY & SCAM AUDITOR */}
      {activeTab === "quality-auditor" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
              TRUST & SAFETY GUARANTEE
            </span>
            <h3 className="text-xl font-bold text-white mt-2">AI Job Quality & Expiration Auditor</h3>
          </div>

          {selectedAuditJob && (
            <div className="space-y-6">
              <div className="p-6 bg-slate-950 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-3">
                  <div>
                    <h4 className="text-base font-bold text-white">Job Quality Evaluation: UNHCR Tech Lead</h4>
                    <p className="text-xs text-slate-400 font-mono">Confidence Index: {selectedAuditJob.confidenceScore}%</p>
                  </div>

                  <div className="text-right font-mono">
                    <div className="text-2xl font-black text-emerald-400">{selectedAuditJob.overallQualityScore}/100</div>
                    <span className="text-[10px] text-slate-400 uppercase block">Quality Score</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block mb-1">Source Reliability</span>
                    <div className="text-emerald-400 font-bold">{selectedAuditJob.breakdown.sourceReliability} / 30 pts</div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block mb-1">Description Depth</span>
                    <div className="text-emerald-400 font-bold">{selectedAuditJob.breakdown.descriptionCompleteness} / 30 pts</div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block mb-1">Freshness Index</span>
                    <div className="text-emerald-400 font-bold">{selectedAuditJob.breakdown.freshnessScore} / 20 pts</div>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block mb-1">Salary Transparency</span>
                    <div className="text-emerald-400 font-bold">{selectedAuditJob.breakdown.compensationTransparency} / 20 pts</div>
                  </div>
                </div>

                <div className="p-4 bg-emerald-950/40 rounded-xl border border-emerald-800/60 text-xs text-emerald-200">
                  <p className="font-mono font-bold text-emerald-400 mb-1">AI Recommendation Note:</p>
                  <p>{selectedAuditJob.recommendationNote}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 5: MULTI-CHANNEL JOB ALERTS */}
      {activeTab === "job-alerts" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
              INTELLIGENT NOTIFICATIONS
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Multi-Channel AI Job Alert Builder</h3>
            <p className="text-xs text-slate-400 mt-1">
              Configure real-time automated notifications delivered through Email, Mobile Push (Android & iOS), and Telegram when new aggregated opportunities match your criteria.
            </p>
          </div>

          <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-slate-400 block mb-1 font-mono">Keywords</label>
                <input
                  type="text"
                  value={alertKeywords}
                  onChange={(e) => setAlertKeywords(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1 font-mono">Location Target</label>
                <input
                  type="text"
                  value={alertLocation}
                  onChange={(e) => setAlertLocation(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 block mb-2 font-mono">Select Notification Delivery Channels</label>
              <div className="flex flex-wrap items-center gap-4 font-mono text-slate-200">
                <label className="flex items-center gap-2 cursor-pointer bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
                  <input
                    type="checkbox"
                    checked={alertChannels.email}
                    onChange={(e) => setAlertChannels({ ...alertChannels, email: e.target.checked })}
                    className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500 bg-slate-950"
                  />
                  <Mail className="w-4 h-4 text-emerald-400" /> Email Notifications
                </label>

                <label className="flex items-center gap-2 cursor-pointer bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
                  <input
                    type="checkbox"
                    checked={alertChannels.mobilePush}
                    onChange={(e) => setAlertChannels({ ...alertChannels, mobilePush: e.target.checked })}
                    className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500 bg-slate-950"
                  />
                  <Smartphone className="w-4 h-4 text-indigo-400" /> Mobile Push (Android & iOS)
                </label>

                <label className="flex items-center gap-2 cursor-pointer bg-slate-900 px-3 py-2 rounded-xl border border-slate-800">
                  <input
                    type="checkbox"
                    checked={alertChannels.telegram}
                    onChange={(e) => setAlertChannels({ ...alertChannels, telegram: e.target.checked })}
                    className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500 bg-slate-950"
                  />
                  <Send className="w-4 h-4 text-cyan-400" /> Telegram Instant Bot Alerts
                </label>
              </div>
            </div>

            <button
              onClick={handleCreateAlert}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg flex items-center gap-2"
            >
              <Bell className="w-4 h-4" />
              <span>Save & Activate Multi-Channel Job Alert</span>
            </button>

            {alertCreatedSuccess && (
              <div className="p-3 bg-emerald-950 border border-emerald-800 text-emerald-300 rounded-xl flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Job alert activated! You will receive updates across your enabled channels.
              </div>
            )}
          </div>
        </div>
      )}

      {/* SECTION 6: SEARCH & VECTOR PIPELINE TOPOLOGY */}
      {activeTab === "system-architecture" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-mono text-purple-400 bg-purple-950 px-2.5 py-1 rounded border border-purple-800">
              DATA PIPELINE PIPELINE TOPOLOGY
            </span>
            <h3 className="text-xl font-bold text-white mt-2">Aggregator Crawling & Vector Indexing Architecture</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-3 text-center text-xs font-mono">
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-cyan-400 block font-bold mb-1">1. Connectors</span>
              <p className="text-slate-400 text-[10px]">XML, REST, Partner Webhooks</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-indigo-400 block font-bold mb-1">2. AI Extraction</span>
              <p className="text-slate-400 text-[10px]">Unstructured &rarr; Structured Data</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-emerald-400 block font-bold mb-1">3. Deduplication</span>
              <p className="text-slate-400 text-[10px]">Canonical Merge Logic</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-amber-400 block font-bold mb-1">4. Quality Audit</span>
              <p className="text-slate-400 text-[10px]">Scam & Expiration Check</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-teal-400 block font-bold mb-1">5. Vector Search</span>
              <p className="text-slate-400 text-[10px]">768-dim Embedding HNSW</p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-pink-400 block font-bold mb-1">6. Alert Engine</span>
              <p className="text-slate-400 text-[10px]">Multi-Channel Trigger</p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 7: POSTGRESQL DATABASE DDL SCHEMA */}
      {activeTab === "db-schema" && (
        <div className="bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-4 animate-fadeIn">
          <span className="text-xs font-mono text-rose-400 bg-rose-950 px-2.5 py-1 rounded border border-rose-800">
            PRISMA / POSTGRESQL DDL SCHEMAS
          </span>
          <h3 className="text-xl font-bold text-white">Aggregator Database & Vector Search DDL</h3>

          <pre className="p-5 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-rose-300 font-mono overflow-x-auto leading-relaxed">
{`-- PostgreSQL DDL Schema for Part 8: AI Job Aggregation & Search Platform

CREATE EXTENSION IF NOT EXISTS vector;

-- 1. Aggregation Job Sources Connector Directory
CREATE TABLE "JobSources" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "sourceName" VARCHAR(255) NOT NULL,
    "category" VARCHAR(100) NOT NULL, -- AFGHANISTAN_PORTAL, INTL_NGO, GLOBAL_TECH, REMOTE_PLATFORM
    "connectorType" VARCHAR(50) NOT NULL, -- REST_API, XML_FEED, JSON_FEED, PARTNER_POST
    "sourceUrl" TEXT NOT NULL,
    "syncFrequency" VARCHAR(50) DEFAULT 'HOURLY',
    "lastSyncAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "activeJobsCount" INT DEFAULT 0,
    "healthStatus" VARCHAR(50) DEFAULT 'HEALTHY',
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP
);

-- 2. Aggregated Jobs Table
CREATE TABLE "AggregatedJobs" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "sourceId" TEXT REFERENCES "JobSources"("id") ON DELETE SET NULL,
    "sourceName" VARCHAR(255) NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "companyName" VARCHAR(255) NOT NULL,
    "companyLogoUrl" TEXT,
    "location" VARCHAR(255) NOT NULL,
    "country" VARCHAR(100) DEFAULT 'Afghanistan',
    "isRemote" BOOLEAN DEFAULT false,
    "employmentType" VARCHAR(50) DEFAULT 'FULL_TIME',
    "experienceLevel" VARCHAR(50) DEFAULT 'MID',
    "salaryRange" VARCHAR(100),
    "requiredSkills" TEXT[] DEFAULT '{}',
    "description" TEXT NOT NULL,
    "qualityScore" INT DEFAULT 90 CHECK (qualityScore >= 0 AND qualityScore <= 100),
    "isDuplicate" BOOLEAN DEFAULT false,
    "canonicalJobId" TEXT,
    "postedAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "embedding" vector(768)
);

-- 3. HNSW Vector Index for Instant Semantic Job Search
CREATE INDEX "aggregated_jobs_embedding_hnsw_idx" 
ON "AggregatedJobs" USING hnsw ("embedding" vector_cosine_ops);

-- 4. Job Quality Scores & Anti-Scam Audit Logs
CREATE TABLE "JobQualityAudits" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "jobId" TEXT NOT NULL REFERENCES "AggregatedJobs"("id") ON DELETE CASCADE,
    "overallQualityScore" INT NOT NULL,
    "sourceReliabilityScore" INT NOT NULL,
    "descriptionCompletenessScore" INT NOT NULL,
    "freshnessScore" INT NOT NULL,
    "compensationTransparencyScore" INT NOT NULL,
    "isSpamRisk" BOOLEAN DEFAULT false,
    "isExpired" BOOLEAN DEFAULT false,
    "confidenceScore" INT DEFAULT 95,
    "recommendationNote" TEXT,
    "auditedAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP
);

-- 5. Multi-Channel Job Alerts Configuration
CREATE TABLE "JobAlerts" (
    "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid(),
    "userId" TEXT NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE,
    "queryKeywords" TEXT NOT NULL,
    "category" VARCHAR(100),
    "location" VARCHAR(100),
    "minSalary" INT DEFAULT 0,
    "alertFrequency" VARCHAR(50) DEFAULT 'DAILY', -- INSTANT, DAILY, WEEKLY
    "enableEmail" BOOLEAN DEFAULT true,
    "enableMobilePush" BOOLEAN DEFAULT true,
    "enableTelegram" BOOLEAN DEFAULT true,
    "telegramChatId" VARCHAR(100),
    "activeStatus" BOOLEAN DEFAULT true,
    "createdAt" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP
);`}
          </pre>
        </div>
      )}
    </div>
  );
};
