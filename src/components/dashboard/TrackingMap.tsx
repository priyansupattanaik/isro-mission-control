import React from "react";
import { MapPin, Radio } from "lucide-react";

const STATIONS = [
  {
    name: "SDSC SHAR",
    lat: "13.7° N",
    lon: "80.2° E",
    top: "65%",
    left: "72%",
  },
  {
    name: "IDSN BYLALU",
    lat: "12.9° N",
    lon: "77.3° E",
    top: "68%",
    left: "70%",
  },
  {
    name: "ISTRAC PORT BLAIR",
    lat: "11.6° N",
    lon: "92.7° E",
    top: "72%",
    left: "78%",
  },
  {
    name: "ANTARCTICA-AGEOS",
    lat: "70.7° S",
    lon: "11.7° E",
    top: "92%",
    left: "55%",
  },
];

export const TrackingMap: React.FC = () => {
  return (
    <div className="w-full max-w-5xl mx-auto mb-12 p-6 bg-space-900/40 border border-space-800 rounded-xl relative overflow-hidden group">
      <div className="flex justify-between items-center mb-4 border-b border-space-800 pb-2">
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-brand-500" />
          <span className="text-xs font-bold tracking-widest text-white uppercase font-mono">
            Ground Station Network
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-green-500 font-mono">
          <Radio size={12} className="animate-pulse" /> ALL_STATIONS_ONLINE
        </div>
      </div>

      <div className="relative aspect-[2.2/1] bg-space-950/80 rounded border border-space-800 overflow-hidden">
        {/* Grid Overlay */}
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 opacity-10 pointer-events-none">
          {[...Array(72)].map((_, i) => (
            <div key={i} className="border-[0.5px] border-space-500" />
          ))}
        </div>

        {/* Synthetic Map Dots (World Simulation) */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Station Blips */}
        {STATIONS.map((station, i) => (
          <div
            key={i}
            className="absolute z-10"
            style={{ top: station.top, left: station.left }}
          >
            <div className="relative group cursor-crosshair">
              {/* Radar Ping */}
              <div className="absolute -inset-2 bg-brand-500/20 rounded-full animate-ping" />
              <div className="w-2 h-2 bg-brand-500 rounded-full shadow-[0_0_8px_#0ea5e9]" />

              {/* Tooltip Card */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 bg-space-950 border border-brand-500 p-3 rounded shadow-2xl z-50 pointer-events-none">
                <div className="text-[10px] font-bold text-brand-400 mb-1">
                  {station.name}
                </div>
                <div className="text-[9px] text-slate-500 font-mono tracking-tighter">
                  LAT: {station.lat} <br /> LON: {station.lon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
