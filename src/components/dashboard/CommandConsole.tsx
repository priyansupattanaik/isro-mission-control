import React from "react";
import {
  Search,
  Filter,
  CheckCircle,
  XCircle,
  List,
  BarChart2,
  LayoutList,
} from "lucide-react";
import { useSpaceAudio } from "../../hooks/useSpaceAudio";

interface CommandConsoleProps {
  search: string;
  setSearch: (val: string) => void;
  statusFilter: "ALL" | "SUCCESS" | "FAILURE";
  setStatusFilter: (val: "ALL" | "SUCCESS" | "FAILURE") => void;
  totalCount: number;
  viewMode: "TIMELINE" | "ANALYTICS";
  setViewMode: (val: "TIMELINE" | "ANALYTICS") => void;
}

export const CommandConsole: React.FC<CommandConsoleProps> = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  totalCount,
  viewMode,
  setViewMode,
}) => {
  const { playChirp } = useSpaceAudio();

  const handleStatusChange = (status: "ALL" | "SUCCESS" | "FAILURE") => {
    playChirp();
    setStatusFilter(status);
  };

  const handleViewChange = (mode: "TIMELINE" | "ANALYTICS") => {
    playChirp();
    setViewMode(mode);
  };

  return (
    <div className="w-full max-w-5xl mx-auto mb-12">
      <div className="bg-space-900/60 backdrop-blur-xl border border-space-800 rounded-xl p-6 shadow-2xl relative overflow-hidden">
        {/* Decorative holographic scanning line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-500 to-transparent opacity-50" />

        <div className="flex flex-col gap-6">
          {/* PRIMARY CONTROLS */}
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Mission Search Module */}
            <div className="relative w-full md:w-1/3 group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-space-800 group-focus-within:text-brand-400 transition-colors" />
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="SEARCH DATABASE..."
                className="block w-full pl-10 pr-3 py-2 border border-space-800 rounded-lg bg-space-950/50 text-brand-100 placeholder-space-800 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-xs font-mono transition-all"
              />
            </div>

            {/* Layout View Switcher */}
            <div className="flex bg-space-950/50 p-1 rounded-lg border border-space-800">
              <button
                onClick={() => handleViewChange("TIMELINE")}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold font-mono transition-all ${
                  viewMode === "TIMELINE"
                    ? "bg-brand-500 text-white shadow-lg"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                <LayoutList className="w-4 h-4" /> LIST
              </button>
              <button
                onClick={() => handleViewChange("ANALYTICS")}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-xs font-bold font-mono transition-all ${
                  viewMode === "ANALYTICS"
                    ? "bg-brand-500 text-white shadow-lg"
                    : "text-slate-500 hover:text-white"
                }`}
              >
                <BarChart2 className="w-4 h-4" /> CHARTS
              </button>
            </div>
          </div>

          {/* SECONDARY FILTERS (Visible only in Timeline mode) */}
          {viewMode === "TIMELINE" && (
            <div className="flex flex-col md:flex-row justify-between items-center border-t border-space-800 pt-4">
              <div className="flex gap-2">
                <button
                  onClick={() => handleStatusChange("ALL")}
                  className={`px-3 py-1 rounded text-[10px] font-bold font-mono border ${
                    statusFilter === "ALL"
                      ? "bg-space-800 border-space-700 text-white"
                      : "border-transparent text-slate-500 hover:text-white"
                  }`}
                >
                  <List className="inline w-3 h-3 mr-1" /> ALL
                </button>
                <button
                  onClick={() => handleStatusChange("SUCCESS")}
                  className={`px-3 py-1 rounded text-[10px] font-bold font-mono border ${
                    statusFilter === "SUCCESS"
                      ? "bg-green-900/30 border-green-900 text-green-400"
                      : "border-transparent text-slate-500 hover:text-green-400"
                  }`}
                >
                  <CheckCircle className="inline w-3 h-3 mr-1" /> SUCCESS
                </button>
                <button
                  onClick={() => handleStatusChange("FAILURE")}
                  className={`px-3 py-1 rounded text-[10px] font-bold font-mono border ${
                    statusFilter === "FAILURE"
                      ? "bg-red-900/30 border-red-900 text-red-400"
                      : "border-transparent text-slate-500 hover:text-red-400"
                  }`}
                >
                  <XCircle className="inline w-3 h-3 mr-1" /> FAILURE
                </button>
              </div>
              <div className="text-[10px] font-mono text-slate-500 mt-2 md:mt-0 tracking-widest">
                ACTIVE_MATCHES:{" "}
                <span className="text-brand-400">{totalCount}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
