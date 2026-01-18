import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { Activity, Zap } from "lucide-react";
import type { Mission } from "../../types";

interface AnalyticsPanelProps {
  missions: Mission[];
}

export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({ missions }) => {
  // 1. Calculate Success Rates
  const outcomeData = useMemo(() => {
    const success = missions.filter((m) => m.outcome === "Success").length;
    const failure = missions.filter((m) => m.outcome === "Failure").length;
    return [
      { name: "Successful", value: success, color: "#22c55e" }, // Green
      { name: "Failed", value: failure, color: "#ef4444" }, // Red
    ];
  }, [missions]);

  // 2. Calculate Vehicle Usage
  const vehicleData = useMemo(() => {
    const counts: Record<string, number> = {};
    missions.forEach((m) => {
      // Group by broad vehicle type (PSLV, GSLV, etc.)
      const type = m.vehicle.split("-")[0].split(" ")[0];
      counts[type] = (counts[type] || 0) + 1;
    });
    return Object.keys(counts)
      .map((key) => ({
        name: key,
        count: counts[key],
      }))
      .sort((a, b) => b.count - a.count); // Sort highest first
  }, [missions]);

  return (
    <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 animate-in fade-in slide-in-from-bottom-10 duration-700">
      {/* CARD 1: MISSION SUCCESS RATIO */}
      <div className="bg-space-900/60 backdrop-blur-xl border border-space-800 rounded-xl p-6 relative overflow-hidden group hover:border-brand-500/50 transition-colors">
        <div className="flex items-center gap-2 mb-6">
          <Activity className="w-5 h-5 text-brand-400" />
          <h3 className="text-lg font-bold text-white font-mono">
            MISSION OUTCOME RATIO
          </h3>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={outcomeData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {outcomeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0b0c15",
                  borderColor: "#2f334d",
                  color: "#fff",
                }}
                itemStyle={{ color: "#fff" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Center Text Overlay */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mt-4">
          <div className="text-3xl font-bold text-white">{missions.length}</div>
          <div className="text-[10px] text-slate-400 font-mono">TOTAL</div>
        </div>
      </div>

      {/* CARD 2: LAUNCH VEHICLE DISTRIBUTION */}
      <div className="bg-space-900/60 backdrop-blur-xl border border-space-800 rounded-xl p-6 relative overflow-hidden group hover:border-brand-500/50 transition-colors">
        <div className="flex items-center gap-2 mb-6">
          <Zap className="w-5 h-5 text-brand-400" />
          <h3 className="text-lg font-bold text-white font-mono">
            VEHICLE DISTRIBUTION
          </h3>
        </div>

        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={vehicleData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#2f334d"
                opacity={0.5}
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                cursor={{ fill: "#2f334d", opacity: 0.4 }}
                contentStyle={{
                  backgroundColor: "#0b0c15",
                  borderColor: "#2f334d",
                  color: "#fff",
                }}
              />
              <Bar
                dataKey="count"
                fill="#38bdf8"
                radius={[4, 4, 0, 0]}
                barSize={30}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
