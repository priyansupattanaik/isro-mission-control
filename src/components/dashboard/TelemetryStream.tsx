import React, { useState, useEffect, useRef } from "react";
import { Terminal } from "lucide-react";
import { useSpaceAudio } from "../../hooks/useSpaceAudio";

export const TelemetryStream: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { playBlip } = useSpaceAudio();

  useEffect(() => {
    const generateLog = () => {
      const stations = [
        "BLR-IDSN",
        "SHAR-STRAC",
        "BYL-DDR",
        "PORT-BLR",
        "LEO-TRACK",
      ];
      const prefix = stations[Math.floor(Math.random() * stations.length)];
      const timestamp = new Date().toISOString().split("T")[1].split(".")[0];

      // Dynamic synthesized telemetry strings
      const strings = [
        `RX_SIG: -${Math.floor(Math.random() * 20 + 85)}dBm // PKT_VALID`,
        `ANT_AZ: ${(Math.random() * 360).toFixed(2)}° // EL: ${(Math.random() * 90).toFixed(2)}°`,
        `UPLINK_STATUS: NOMINAL // BANDWIDTH: ${(Math.random() * 40 + 20).toFixed(1)}Mbps`,
        `DOPPLER_OFFSET: ${(Math.random() * 1.5 - 0.75).toFixed(4)}kHz`,
        `HEX_FRAME: [0x${Math.random().toString(16).slice(2, 10).toUpperCase()}]`,
        `THERMAL_CORE: +${(Math.random() * 10 + 22).toFixed(1)}°C // STABLE`,
      ];

      const newLog = `[${timestamp}] ${prefix} >> ${strings[Math.floor(Math.random() * strings.length)]}`;

      // Auto-play the digital blip sound
      playBlip();

      setLogs((prev) => [...prev.slice(-14), newLog]); // Maintain 15-line buffer
    };

    const interval = setInterval(generateLog, 1800);
    return () => clearInterval(interval);
  }, [playBlip]);

  // Handle auto-scrolling to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="w-full max-w-5xl mx-auto mb-12 group">
      <div className="bg-black/90 border border-space-800 rounded-lg overflow-hidden shadow-2xl transition-all group-hover:border-brand-500/30">
        {/* Terminal Header */}
        <div className="bg-space-900 px-4 py-2 border-b border-space-800 flex items-center gap-2">
          <Terminal className="w-3 h-3 text-brand-400" />
          <span className="text-[9px] font-mono font-bold text-slate-400 tracking-[0.2em]">
            SYSTEM_UPLINK_TERMINAL_V1.0
          </span>
          <div className="flex gap-1.5 ml-auto">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <div className="w-1.5 h-1.5 rounded-full bg-space-700" />
            <div className="w-1.5 h-1.5 rounded-full bg-space-700" />
          </div>
        </div>

        {/* Scrollable Terminal Content */}
        <div
          ref={scrollRef}
          className="p-4 h-44 overflow-y-auto font-mono text-[10px] md:text-xs text-brand-400/90 space-y-1 bg-grid-pattern scroll-smooth"
          style={{ backgroundSize: "24px 24px" }}
        >
          {logs.map((log, i) => (
            <div
              key={i}
              className="flex gap-3 hover:bg-brand-500/5 transition-colors"
            >
              <span className="opacity-20 select-none">
                {(i + 1).toString().padStart(2, "0")}
              </span>
              <span
                className={i === logs.length - 1 ? "text-white font-bold" : ""}
              >
                {log}
              </span>
            </div>
          ))}
          <div className="inline-block w-2 h-4 bg-brand-500 animate-[pulse_0.8s_infinite] align-middle ml-1" />
        </div>
      </div>
    </div>
  );
};
