import React, { useState } from "react";
import { API_ENDPOINTS } from "../../data/architectureDocs";
import { ApiEndpointSpec } from "../../types";
import { Code, Play, CheckCircle2, Shield, Lock, Send } from "lucide-react";

import { Language } from "../../data/translations";

interface ApiArchProps {
  language?: Language;
}

export const ApiArch: React.FC<ApiArchProps> = ({ language = "en" }) => {
  const [selectedApi, setSelectedApi] = useState<ApiEndpointSpec>(API_ENDPOINTS[0]);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const handleTestApi = () => {
    setIsExecuting(true);
    setApiResponse(null);

    setTimeout(() => {
      setApiResponse(
        selectedApi.sampleResponse ||
          JSON.stringify(
            {
              status: 200,
              success: true,
              timestamp: new Date().toISOString(),
              message: `Simulated call to ${selectedApi.path} executed successfully.`
            },
            null,
            2
          )
      );
      setIsExecuting(false);
    }, 600);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
          SECTION 5: API ARCHITECTURE & INTERACTIVE SPEC EXPLORER
        </span>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-3">
          REST & GraphQL API Specifications & Security
        </h2>
        <p className="text-slate-400 text-sm max-w-3xl mt-1">
          Karyab AI exposes RESTful endpoints and GraphQL queries protected by JWT Bearer tokens, CORS origins, rate-limiting buckets, and schema validation middleware.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Endpoint Selector Menu */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-mono uppercase text-slate-400 mb-2">Exposed API Contracts</h3>
          {API_ENDPOINTS.map((api, idx) => (
            <div
              key={idx}
              onClick={() => {
                setSelectedApi(api);
                setApiResponse(null);
              }}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedApi.path === api.path
                  ? "bg-slate-800 border-emerald-500 shadow-md"
                  : "bg-slate-900 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    api.method === "POST"
                      ? "bg-blue-950 text-blue-400 border border-blue-800"
                      : "bg-emerald-950 text-emerald-400 border border-emerald-800"
                  }`}
                >
                  {api.method}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">{api.service}</span>
              </div>
              <h4 className="text-xs font-mono text-white mt-2 font-bold truncate">{api.path}</h4>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{api.description}</p>
            </div>
          ))}
        </div>

        {/* Selected Endpoint Contract & Live Simulator */}
        <div className="lg:col-span-8 bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-mono font-bold px-2.5 py-1 rounded ${
                    selectedApi.method === "POST"
                      ? "bg-blue-950 text-blue-400 border border-blue-800"
                      : "bg-emerald-950 text-emerald-400 border border-emerald-800"
                  }`}
                >
                  {selectedApi.method}
                </span>
                <span className="text-sm font-mono text-white font-bold">{selectedApi.path}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{selectedApi.description}</p>
            </div>

            <button
              onClick={handleTestApi}
              disabled={isExecuting}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-emerald-900/30 transition-all disabled:opacity-50"
            >
              {isExecuting ? (
                <span className="animate-spin text-xs">🌀</span>
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
              {isExecuting ? "Executing Call..." : "Execute API Sandbox Call"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase block mb-1">Rate Limit Policy</span>
              <span className="text-emerald-400 font-mono font-bold">{selectedApi.rateLimit}</span>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase block mb-1">Roles Authorized</span>
              <span className="text-indigo-300 font-mono font-bold">{selectedApi.rolesAllowed.join(", ")}</span>
            </div>
          </div>

          {/* Sample Request Payload */}
          {selectedApi.samplePayload && (
            <div>
              <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Sample HTTP Request Payload</h4>
              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-emerald-300 font-mono text-xs overflow-x-auto">
                {selectedApi.samplePayload}
              </pre>
            </div>
          )}

          {/* Live API Execution Output */}
          <div>
            <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">
              HTTP Response Payload {apiResponse && <span className="text-emerald-400">(Status: 200 OK)</span>}
            </h4>
            <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-sky-300 font-mono text-xs overflow-x-auto min-h-[120px]">
              {apiResponse || "// Click 'Execute API Sandbox Call' above to execute request against Karyab AI server API"}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
