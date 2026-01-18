import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cpu, MapPin, Weight, FileText } from "lucide-react";
import type { Mission } from "../../types";

interface MissionModalProps {
  mission: Mission | null;
  onClose: () => void;
}

export const MissionModal: React.FC<MissionModalProps> = ({
  mission,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {mission && (
        <>
          {/* 1. Backdrop (Click to close) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* 2. The Holographic Dossier */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-space-900/90 border border-brand-500/50 w-full max-w-2xl rounded-2xl shadow-[0_0_50px_rgba(14,165,233,0.2)] overflow-hidden pointer-events-auto relative flex flex-col max-h-[90vh]">
              {/* Header Strip */}
              <div className="bg-space-950 p-6 border-b border-space-800 flex justify-between items-start">
                <div>
                  <div className="text-xs font-mono text-brand-500 mb-1">
                    CLASSIFIED DOSSIER // ID: {mission.id}
                  </div>
                  <h2 className="text-3xl font-bold text-white uppercase tracking-wider">
                    {mission.name}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-space-800 rounded-full transition-colors text-slate-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-6 overflow-y-auto custom-scrollbar">
                {/* Status Badge */}
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold font-mono mb-6 ${
                    mission.outcome === "Success"
                      ? "bg-green-900/30 text-green-400 border border-green-900"
                      : "bg-red-900/30 text-red-400 border border-red-900"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full ${mission.outcome === "Success" ? "bg-green-500" : "bg-red-500"}`}
                  />
                  MISSION STATUS: {mission.outcome.toUpperCase()}
                </div>

                {/* Grid Layout for Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <div className="bg-space-950/50 p-4 rounded-lg border border-space-800">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-mono mb-1">
                      <Cpu className="w-4 h-4 text-brand-400" /> LAUNCH VEHICLE
                    </div>
                    <div className="text-xl font-bold text-white">
                      {mission.vehicle}
                    </div>
                  </div>

                  <div className="bg-space-950/50 p-4 rounded-lg border border-space-800">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-mono mb-1">
                      <Weight className="w-4 h-4 text-purple-400" /> PAYLOAD
                      MASS
                    </div>
                    <div className="text-xl font-bold text-white">
                      {mission.payload_mass}
                    </div>
                  </div>

                  <div className="bg-space-950/50 p-4 rounded-lg border border-space-800 md:col-span-2">
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-mono mb-1">
                      <MapPin className="w-4 h-4 text-green-400" /> LAUNCH SITE
                    </div>
                    <div className="text-white">{mission.launch_site}</div>
                  </div>
                </div>

                {/* Description Text */}
                <div className="relative">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono mb-2">
                    <FileText className="w-4 h-4 text-blue-400" /> MISSION BRIEF
                  </div>
                  <p className="text-slate-300 leading-relaxed border-l-2 border-brand-500/30 pl-4">
                    {mission.description}
                  </p>
                </div>
              </div>

              {/* Decorative Footer */}
              <div className="bg-space-950 p-3 border-t border-space-800 text-center">
                <div className="text-[10px] text-space-800 font-mono">
                  ISRO // SECURE TRANSMISSION // END OF FILE
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
