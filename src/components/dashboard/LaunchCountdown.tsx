import React, { useState, useEffect } from "react";
import { Timer, Radio, AlertTriangle } from "lucide-react";
import { useSpaceAudio } from "../../hooks/useSpaceAudio";

export const LaunchCountdown: React.FC = () => {
  const { playBlip } = useSpaceAudio();
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [phase, setPhase] = useState("PRE-LAUNCH CHECK");

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) return 0;

        // Update Phase based on time
        if (prev === 300) setPhase("PROPELLANT LOADING");
        if (prev === 60) setPhase("TERMINAL COUNTDOWN");
        if (prev === 10) setPhase("IGNITION SEQUENCE");

        // Play audio blip for the final 10 seconds
        if (prev <= 10) playBlip();

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [playBlip]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="w-full max-w-5xl mx-auto mb-12">
      <div className="bg-space-900/40 border-l-4 border-brand-500 p-6 rounded-r-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
        {/* Decorative Background ID */}
        <div className="absolute -right-4 -bottom-4 text-7xl font-bold text-white/5 pointer-events-none select-none">
          T-MINUS
        </div>

        <div className="flex items-center gap-4">
          <div className="p-4 bg-brand-500/10 rounded-full">
            <Timer
              className={`w-8 h-8 ${timeLeft <= 60 ? "text-red-500 animate-pulse" : "text-brand-500"}`}
            />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500 tracking-[0.3em] uppercase">
              Upcoming: Gaganyaan-1
            </div>
            <div className="text-2xl font-bold text-white tracking-tighter">
              HUMAN SPACEFLIGHT MISSION
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <div className="text-5xl font-mono font-bold text-white tabular-nums tracking-tighter">
            T- {formatTime(timeLeft)}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Radio size={12} className="text-brand-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-brand-400 tracking-widest uppercase">
              {phase}
            </span>
          </div>
        </div>

        {timeLeft <= 10 && (
          <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none flex items-center justify-center">
            <div className="flex items-center gap-2 text-red-500 text-[10px] font-bold">
              <AlertTriangle size={12} /> CRITICAL_PHASE_ACTIVE
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
