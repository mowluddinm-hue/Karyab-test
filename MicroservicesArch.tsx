import React, { useState } from "react";
import { MICROSERVICES_LIST } from "../../data/architectureDocs";
import { MicroserviceSpec } from "../../types";
import { Server, Shield, Database, Activity, Code, CheckCircle, Search } from "lucide-react";

import { Language } from "../../data/translations";

interface MicroservicesArchProps {
  language?: Language;
}

export const MicroservicesArch: React.FC<MicroservicesArchProps> = ({ language = "en" }) => {
  const [selectedService, setSelectedService] = useState<MicroserviceSpec>(MICROSERVICES_LIST[0]);
  const [searchFilter, setSearchFilter] = useState("");

  const filteredServices = MICROSERVICES_LIST.filter(
    (s) =>
      s.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      s.code.toLowerCase().includes(searchFilter.toLowerCase()) ||
      s.description.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 3: MICROSERVICES ARCHITECTURE (10 ISOLATED DOMAINS)
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          Microservices Domain Specifications & SLA Contracts
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Karyab AI enforces strict domain boundaries. Each containerized microservice manages its own transactional storage, security controls, rate-limiting rules, and SLA commitments.
        </p>

        {/* Search */}
        <div className="mt-4 max-w-md relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search microservices (e.g. Auth, AI, Job, Payment)..."
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Service List Menu */}
        <div className="lg:col-span-5 space-y-3">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedService.id === service.id
                  ? "bg-slate-800/90 border-emerald-500 shadow-md"
                  : "bg-slate-900 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800/80">
                  {service.code}
                </span>
                <span className="text-[11px] font-mono text-slate-400">{service.slaTarget}</span>
              </div>
              <h3 className="text-sm font-bold text-white mt-2">{service.name}</h3>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Selected Service Detail Spec Panel */}
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                {selectedService.code}
              </span>
              <h3 className="text-xl font-bold text-white mt-2">{selectedService.name}</h3>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Service SLA</span>
              <span className="text-xs font-mono font-bold text-emerald-400">{selectedService.slaTarget}</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Core Domain Responsibilities</h4>
            <ul className="space-y-2">
              {selectedService.responsibility.map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              <div className="flex items-center gap-2 text-slate-300 text-xs font-bold mb-2">
                <Database className="w-4 h-4 text-rose-400" />
                <span>Database Strategy</span>
              </div>
              <p className="text-xs text-slate-400">{selectedService.databaseType}</p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              <div className="flex items-center gap-2 text-slate-300 text-xs font-bold mb-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                <span>Security Policies</span>
              </div>
              <ul className="text-xs text-slate-400 space-y-1">
                {selectedService.securityControls.map((sec, i) => (
                  <li key={i}>• {sec}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Primary Exposed REST APIs</h4>
            <div className="space-y-2 font-mono text-xs">
              {selectedService.primaryAPIs.map((api, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 text-emerald-300 flex items-center justify-between">
                  <span>{api}</span>
                  <span className="text-[10px] text-slate-500 font-sans">v1 Endpoint</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
