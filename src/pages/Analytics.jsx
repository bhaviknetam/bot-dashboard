import React, { useMemo } from "react";
import { useBotStore } from "../store/botStore";
import ChartCard from "../components/ChartCard";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const COLORS = ["#22c55e", "#f97316", "#0ea5e9", "#ef4444"];

export default function Analytics() {
  const bots = useBotStore((s) => s.bots);

  const statusData = useMemo(() => {
    const map = {};
    bots.forEach((b) => {
      map[b.status] = (map[b.status] || 0) + 1;
    });
    return Object.entries(map).map(([status, value]) => ({ status, value }));
  }, [bots]);

  const batteryData = bots.map((b) => ({
    name: b.name,
    battery: b.battery,
  }));

  return (
    <div className="py-6">
      <div className="mb-4">
        <div className="text-xs font-mono text-emerald-400">
          ANALYTICS MODULE
        </div>
        <h2 className="text-2xl font-semibold text-slate-100">
          Fleet Metrics
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Status distribution and battery health at a glance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCard title="Status Distribution">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="status"
                outerRadius={80}
                innerRadius={40}
              >
                {statusData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                    stroke="#020617"
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Battery Levels">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={batteryData}>
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#020617",
                  border: "1px solid #334155",
                  fontSize: 12,
                }}
              />
              <Bar dataKey="battery" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
