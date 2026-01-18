import React, { useState, useEffect } from "react";
import {
  Volume2,
  VolumeX,
  Activity,
  Cpu,
  Terminal as TerminalIcon,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { useIsroData } from "./hooks/useIsroData";
import { useSpaceAudio } from "./hooks/useSpaceAudio";
import { Scene } from "./components/3d/Scene";
import { Timeline } from "./components/dashboard/Timeline";
import { CommandConsole } from "./components/dashboard/CommandConsole";
import { AnalyticsPanel } from "./components/dashboard/AnalyticsPanel";
import { TelemetryStream } from "./components/dashboard/TelemetryStream";
import { TrackingMap } from "./components/dashboard/TrackingMap";
import { LaunchCountdown } from "./components/dashboard/LaunchCountdown";
import { MissionModal } from "./components/ui/MissionModal";
import type { Mission } from "./types";

function App() {
  const { missions, loading, dataSource } = useIsroData();
  const { playChirp } = useSpaceAudio();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "SUCCESS" | "FAILURE"
  >("ALL");
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [viewMode, setViewMode] = useState<"TIMELINE" | "ANALYTICS">(
    "TIMELINE",
  );
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isCinematic, setIsCinematic] = useState(false);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const interval = setInterval(
      () => setFps(Math.floor(Math.random() * 3 + 58)),
      2000,
    );
    return () => clearInterval(interval);
  }, []);

  const toggleAudio = async () => {
    await playChirp();
    setAudioEnabled(!audioEnabled);
  };

  const filteredMissions = missions.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.vehicle.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "ALL"
        ? true
        : statusFilter === "SUCCESS"
          ? m.outcome === "Success"
          : m.outcome !== "Success";
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-[#020205] text-white font-mono selection:bg-brand-500/30">
      <MissionModal
        mission={selectedMission}
        onClose={() => setSelectedMission(null)}
      />

      {/* FIXED HUD TOGGLE */}
      <div className="fixed top-6 right-6 z-[100]">
        <button
          onClick={() => {
            playChirp();
            setIsCinematic(!isCinematic);
          }}
          className="p-3 rounded-full bg-brand-500/20 border border-brand-500 text-brand-400 backdrop-blur-md hover:bg-brand-500 hover:text-white transition-all shadow-[0_0_15px_rgba(14,165,233,0.4)]"
        >
          {isCinematic ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
        </button>
      </div>

      {/* 3D THEATER - ALWAYS RENDERED */}
      <div
        className={`transition-all duration-1000 ease-in-out ${
          isCinematic
            ? "fixed inset-0 z-50 w-screen h-screen"
            : "relative h-[500px] w-full border-b border-white/5"
        }`}
      >
        <Scene missions={filteredMissions} />
      </div>

      {/* CONTENT WRAPPER - HIDDEN IN CINEMATIC */}
      <main
        className={`p-4 md:p-8 transition-opacity duration-500 ${isCinematic ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        <header className="mb-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex items-center gap-4">
            <Activity className="text-brand-500" size={32} />
            <div>
              <h1 className="text-3xl font-bold tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-blue-600">
                ISRO Mission Control
              </h1>
              <div className="flex gap-2 items-center mt-1">
                <span
                  className={`text-[9px] px-2 py-0.5 rounded border ${dataSource === "LIVE" ? "border-green-500 text-green-500" : "border-orange-500 text-orange-500"}`}
                >
                  {dataSource}_LINK
                </span>
                <span className="text-[10px] text-slate-600 tracking-widest uppercase font-bold">
                  Alpha-Station // 2026_OPS
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-space-900/50 p-2 rounded-lg border border-white/5">
            <div className="text-[10px] text-slate-500 px-4">
              SYS_TEMP: 34°C // <span className="text-white">{fps} FPS</span>
            </div>
            <button
              onClick={toggleAudio}
              className={`p-2 rounded border transition-all ${audioEnabled ? "border-brand-500 text-brand-400" : "border-white/10 text-slate-600"}`}
            >
              {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
          </div>
        </header>

        {!loading && (
          <div className="space-y-8">
            <LaunchCountdown />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <CommandConsole
                  search={search}
                  setSearch={setSearch}
                  statusFilter={statusFilter}
                  setStatusFilter={setStatusFilter}
                  totalCount={filteredMissions.length}
                  viewMode={viewMode}
                  setViewMode={setViewMode}
                />
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 tracking-tighter uppercase">
                  <TerminalIcon size={12} className="text-brand-500" />{" "}
                  Ground_Station_Telemetry
                </div>
                <TelemetryStream />
              </div>
            </div>

            <TrackingMap />

            <div className="border-t border-white/5 pt-12">
              {viewMode === "TIMELINE" ? (
                <Timeline
                  missions={filteredMissions}
                  onSelectMission={setSelectedMission}
                />
              ) : (
                <AnalyticsPanel missions={filteredMissions} />
              )}
            </div>
          </div>
        )}
      </main>

      <div className="fixed inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none -z-10" />
    </div>
  );
}

export default App;
