import React from "react";
import { Server, Cloud, GitBranch, Terminal, Shield, CheckCircle2 } from "lucide-react";

import { Language } from "../../data/translations";

interface CloudDeploymentProps {
  language?: Language;
}

export const CloudDeployment: React.FC<CloudDeploymentProps> = ({ language = "en" }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 9: CLOUD DEPLOYMENT & KUBERNETES CI/CD PIPELINE
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          Multi-Cloud Container Orchestration & CI/CD
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Production-ready Kubernetes container deployment strategy with automated GitHub Actions testing, zero-downtime rolling updates, and Google Cloud / AWS multi-region failover.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">ENV 01</span>
          <h3 className="text-base font-bold text-white">Development Environment</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Local Docker Compose setup mirroring production microservices, PostgreSQL, and Redis container clusters for local rapid prototyping.
          </p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <span className="text-xs font-mono text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded border border-indigo-800">ENV 02</span>
          <h3 className="text-base font-bold text-white">Staging / QA Cluster</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Automated preview deployments per GitHub pull request. Runs integration tests, security vulnerability scans, and AI benchmark checks.
          </p>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
          <span className="text-xs font-mono text-rose-400 bg-rose-950 px-2 py-0.5 rounded border border-rose-800">ENV 03</span>
          <h3 className="text-base font-bold text-white">Production K8s Cluster</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Auto-scaling Kubernetes pods with rolling deployment strategy, health probe checks, TLS 1.3 certificates, and Cloudflare edge protection.
          </p>
        </div>
      </div>

      {/* Kubernetes Manifest Code Sample */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          Production K8s Deployment Manifest Example (`karyab-job-ms.yaml`)
        </h3>
        <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
{`apiVersion: apps/v1
kind: Deployment
metadata:
  name: karyab-job-service
  namespace: production
spec:
  replicas: 3
  selector:
    matchLabels:
      app: karyab-job-service
  template:
    metadata:
      labels:
        app: karyab-job-service
    spec:
      containers:
      - name: job-service
        image: gcr.io/karyab-ai-prod/job-service:v1.0.0
        ports:
        - containerPort: 3000
        resources:
          limits:
            cpu: "1000m"
            memory: "1024Mi"
          requests:
            cpu: "250m"
            memory: "256Mi"
        livenessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 15
          periodSeconds: 10`}
        </pre>
      </div>
    </div>
  );
};
