import React, { useState } from "react";
import { DATABASE_ENTITIES } from "../../data/architectureDocs";
import { DatabaseEntity } from "../../types";
import { Database, Key, Shield, HardDrive, Cpu, Table } from "lucide-react";

import { Language } from "../../data/translations";

interface DatabaseArchProps {
  language?: Language;
}

export const DatabaseArch: React.FC<DatabaseArchProps> = ({ language = "en" }) => {
  const [activeEntity, setActiveEntity] = useState<DatabaseEntity>(DATABASE_ENTITIES[0]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 4: DATABASE ARCHITECTURE & ERD STRATEGY
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          PostgreSQL 16 Relational Schema & Vector Strategy
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          ACID-compliant relational database strategy powered by PostgreSQL 16 and Prisma ORM. Uses pgvector extensions for 1536-dimensional candidate-job skill embeddings and sub-millisecond Redis memory caching.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Entity Selector List */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-mono uppercase text-slate-400 mb-2">Core Database Entities</h3>
          {DATABASE_ENTITIES.map((entity, idx) => (
            <div
              key={idx}
              onClick={() => setActiveEntity(entity)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                activeEntity.table === entity.table
                  ? "bg-slate-800 border-emerald-500 shadow-md"
                  : "bg-slate-900 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  {entity.table}
                </span>
                <span className="text-[10px] text-slate-500">{entity.columns.length} columns</span>
              </div>
              <h4 className="text-sm font-bold text-white mt-2">{entity.name}</h4>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{entity.description}</p>
            </div>
          ))}
        </div>

        {/* Selected Entity Schema Table & Index Inspector */}
        <div className="lg:col-span-8 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-mono text-emerald-400 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                Table: {activeEntity.table}
              </span>
              <h3 className="text-xl font-bold text-white mt-2">{activeEntity.name} Schema</h3>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Primary Key</span>
              <span className="text-xs font-mono font-bold text-emerald-400">UUID (gen_random_uuid)</span>
            </div>
          </div>

          {/* Columns Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400 font-mono">
                  <th className="p-2.5">Column Name</th>
                  <th className="p-2.5">Type</th>
                  <th className="p-2.5">Constraints</th>
                  <th className="p-2.5">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
                {activeEntity.columns.map((col, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="p-2.5 font-bold text-emerald-300">{col.name}</td>
                    <td className="p-2.5 text-indigo-300">{col.type}</td>
                    <td className="p-2.5 text-slate-400">{col.constraints}</td>
                    <td className="p-2.5 text-slate-300 font-sans">{col.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Indexing Strategy */}
          <div>
            <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Performance Indexing Strategy</h4>
            <div className="space-y-1.5 font-mono text-xs">
              {activeEntity.indexes.map((idx, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-sky-300">
                  {idx}
                </div>
              ))}
            </div>
          </div>

          {/* Security & Privacy Note */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
            <Shield className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-white block">Data Privacy & Security Controls</span>
              <p className="text-xs text-slate-400 mt-0.5">{activeEntity.securityNote}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
