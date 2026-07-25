import React, { useState } from "react";
import { KARYAB_METADATA, SYSTEM_METRICS } from "../../data/architectureDocs";
import {
  Server,
  Globe,
  Database,
  ShieldCheck,
  Cpu,
  Zap,
  ArrowRight,
  CheckCircle2,
  Lock,
  Layers,
  Activity,
  Workflow
} from "lucide-react";

import { Language } from "../../data/translations";

interface HighLevelArchitectureProps {
  language?: Language;
}

export const HighLevelArchitecture: React.FC<HighLevelArchitectureProps> = ({ language = "en" }) => {
  const [selectedNode, setSelectedNode] = useState<string>("api-gateway");

  const nodesInfo: Record<string, { title: string; type: string; desc: string; detail: string; tech: string }> = {
    "client-layer": {
      title: "Client & Web Applications Layer",
      type: "Edge Client",
      desc: "Responsive React 19 Single Page Application, Progressive Web App (PWA), and localized Mobile Clients.",
      detail: "Provides sub-100ms UI interactions, localized Dari/Pashto/English translation contexts, optimistic state management, and offline cache for areas with unreliable connectivity.",
      tech: "React 19, TypeScript, Tailwind CSS v4, Motion, PWA Workbox"
    },
    "cloudflare-edge": {
      title: "Cloudflare Enterprise CDN & WAF",
      type: "Security & Edge",
      desc: "Global Edge Security, SSL/TLS 1.3 Termination, DDoS Mitigation, and static asset caching.",
      tech: "Cloudflare Anycast IP, WAF OWASP Rulesets, Rate Limiting",
      detail: "Filters malicious bot traffic, buffers HTTP floods, and serves cached static assets directly from regional edge nodes in Central Asia and Middle East."
    },
    "api-gateway": {
      title: "Karyab Enterprise API Gateway",
      type: "Gateway & Routing",
      desc: "Central entry point handling request routing, JWT token validation, rate-limiting, and payload sanitization.",
      tech: "Express / NGINX Ingress Controller / Redis Token Bucket",
      detail: "Receives all incoming REST/GraphQL requests, validates authorization headers, strips malicious parameters, and dispatches calls to target microservices."
    },
    "microservices-mesh": {
      title: "Isolated Microservices Domain Mesh",
      type: "Core Application Logic",
      desc: "10 independent containerized domain services handling Auth, Profiles, Jobs, Matching, and Payments.",
      tech: "Node.js / NestJS, Docker, Kubernetes Horizontal Pod Autoscalers",
      detail: "Services communicate over gRPC / internal HTTP for low-latency calls, maintaining database separation per domain boundary."
    },
    "ai-engine": {
      title: "Gemini 2.5 AI & Vector Engine",
      type: "Artificial Intelligence",
      desc: "Gemini 2.5 Flash pipeline for resume parsing, candidate ranking vector embeddings, and interview coaching.",
      tech: "Google Gemini 2.5 API, pgvector / Qdrant, Async Queue Worker",
      detail: "Executes deep semantic analysis on resumes, converts job specs and candidate profiles into 1536-dimensional vectors, and calculates weighted suitability scores."
    },
    "event-bus": {
      title: "Async Message Broker & Event Stream",
      type: "Event-Driven Backbone",
      desc: "Redis Streams & Pub/Sub for background jobs, notification dispatch, and real-time candidate status updates.",
      tech: "Redis Streams, BullMQ, WebSockets",
      detail: "Decouples synchronous API calls from heavy async tasks like PDF generation, email/SMS dispatch, and candidate matrix recalculation."
    },
    "data-layer": {
      title: "Multi-Model Persistence & Cache Layer",
      type: "Data Architecture",
      desc: "Primary PostgreSQL 16 relational database with Redis memory cache and encrypted S3 object storage.",
      tech: "PostgreSQL 16 (ACID), Redis v7 (Memory Cache), AWS S3 (Resumes & Certificates)",
      detail: "Enforces strict relational integrity for job applications, payments, and company licenses, while Redis caches hot job listings for sub-millisecond retrieval."
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
                SECTION 1: HIGH LEVEL SYSTEM ARCHITECTURE
              </span>
              <span className="text-xs text-slate-400 font-mono">Document Release 1.0</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              KARYAB AI Overall System Architecture & Data Flow
            </h2>
            <p className="text-slate-400 text-sm max-w-3xl mt-1">
              Enterprise-grade microservices architecture designed by CTO & Founder <strong className="text-slate-200">{KARYAB_METADATA.founder}</strong> ({KARYAB_METADATA.country}). Engineered for global fault tolerance, sub-50ms API responses, and seamless AI candidate matching for millions of job seekers and employers.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-right">
              <span className="text-xs text-slate-400 block">System Capacity</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">2.5M+ Active Users</span>
            </div>
          </div>
        </div>

        {/* SLA Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800">
          {SYSTEM_METRICS.map((metric, i) => (
            <div key={i} className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
              <span className="text-xs text-slate-400 block">{metric.label}</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-lg font-bold text-white font-mono">{metric.value}</span>
                <span className="text-[11px] text-emerald-400 font-medium">{metric.change}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Architecture Flow Diagram */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Workflow className="w-5 h-5 text-emerald-400" />
              Interactive Enterprise System Topology Diagram
            </h3>
            <p className="text-xs text-slate-400">Click any architectural block below to inspect service contracts and technology specifications.</p>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800/80">
            Click Node to Inspect
          </span>
        </div>

        {/* Visual Diagram Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4 bg-slate-950 p-6 rounded-xl border border-slate-800/90 relative">
            {/* Layer 1: Client Access */}
            <div
              onClick={() => setSelectedNode("client-layer")}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === "client-layer"
                  ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-900/20"
                  : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Client Access Layer</h4>
                    <p className="text-xs text-slate-400">Web SPA (React 19), Mobile PWA, Localization (Dari, Pashto, English)</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">Layer 1</span>
              </div>
            </div>

            <div className="flex justify-center my-1">
              <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
            </div>

            {/* Layer 2: Cloudflare Edge */}
            <div
              onClick={() => setSelectedNode("cloudflare-edge")}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === "cloudflare-edge"
                  ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-900/20"
                  : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Cloudflare Enterprise Edge & WAF</h4>
                    <p className="text-xs text-slate-400">DDoS Protection, SSL 1.3, Rate-Limiting, Global CDN Edge</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800">Layer 2</span>
              </div>
            </div>

            <div className="flex justify-center my-1">
              <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
            </div>

            {/* Layer 3: API Gateway */}
            <div
              onClick={() => setSelectedNode("api-gateway")}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === "api-gateway"
                  ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-900/20"
                  : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Karyab Enterprise API Gateway</h4>
                    <p className="text-xs text-slate-400">JWT Authentication, Rate Limiting, Route Proxy, CORS Policy</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-blue-400 bg-blue-950 px-2 py-0.5 rounded border border-blue-800">Layer 3</span>
              </div>
            </div>

            <div className="flex justify-center my-1">
              <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
            </div>

            {/* Layer 4: Microservices Mesh & AI Engine */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div
                onClick={() => setSelectedNode("microservices-mesh")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedNode === "microservices-mesh"
                    ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-900/20"
                    : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-4 h-4 text-sky-400" />
                  <h4 className="text-xs font-semibold text-white">10 Microservices Mesh</h4>
                </div>
                <p className="text-[11px] text-slate-400">Auth, Users, Jobs, Payments, Notifications, Admin</p>
              </div>

              <div
                onClick={() => setSelectedNode("ai-engine")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedNode === "ai-engine"
                    ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-900/20"
                    : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <h4 className="text-xs font-semibold text-white">Gemini 2.5 AI Engine</h4>
                </div>
                <p className="text-[11px] text-slate-400">Resume Parser, Candidate Ranking, Vector Matcher</p>
              </div>
            </div>

            <div className="flex justify-center my-1">
              <ArrowRight className="w-4 h-4 text-slate-600 rotate-90" />
            </div>

            {/* Layer 5: Data & Event Bus */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div
                onClick={() => setSelectedNode("event-bus")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedNode === "event-bus"
                    ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-900/20"
                    : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-semibold text-white">Redis Event Bus & Streams</h4>
                </div>
                <p className="text-[11px] text-slate-400">Async Task Queues, Real-time WebSockets, Notifications</p>
              </div>

              <div
                onClick={() => setSelectedNode("data-layer")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedNode === "data-layer"
                    ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-900/20"
                    : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Database className="w-4 h-4 text-rose-400" />
                  <h4 className="text-xs font-semibold text-white">Multi-Model Data Layer</h4>
                </div>
                <p className="text-[11px] text-slate-400">PostgreSQL 16, pgvector, Redis Cache, AWS S3 Buckets</p>
              </div>
            </div>
          </div>

          {/* Node Inspector Details Panel */}
          <div className="lg:col-span-4 bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col justify-between">
            {nodesInfo[selectedNode] ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                    {nodesInfo[selectedNode].type}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white">{nodesInfo[selectedNode].title}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    {nodesInfo[selectedNode].desc}
                  </p>
                </div>

                <div className="bg-slate-900 p-3.5 rounded-lg border border-slate-800">
                  <span className="text-[11px] font-mono text-slate-400 uppercase block mb-1">Target Stack</span>
                  <span className="text-xs font-semibold text-emerald-300 font-mono block">
                    {nodesInfo[selectedNode].tech}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-slate-400 uppercase block mb-1">Architectural Implementation</span>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {nodesInfo[selectedNode].detail}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center text-slate-500 py-12">
                Select a topology node to view details
              </div>
            )}

            <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Security Compliance</span>
              <span className="text-emerald-400 font-mono font-semibold">ISO 27001 & OWASP Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Architectural Principles Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Decoupled Microservices Domain</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Every business capability (User Authentication, Job Postings, Resume Optimization, AI Matching, and Payments) operates as an isolated containerized microservice with its own dedicated database boundary.
          </p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Sub-Second AI Matching Engine</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Combines Google Gemini 2.5 Flash semantic processing with pgvector dimensional embeddings to evaluate skill equivalencies, work experience relevance, and regional language preferences in real time.
          </p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Global Scale & Low Bandwidth Resiliency</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Specially tailored for Central Asian and global infrastructure. Progressive Web App caching and lightweight SMS/WebSocket failover notifications guarantee job seekers never miss an interview alert.
          </p>
        </div>
      </div>
    </div>
  );
};
