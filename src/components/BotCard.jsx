import React from "react";

const statusColorMap = {
  idle: "bg-slate-700 text-slate-200 border-slate-500",
  busy: "bg-amber-500/10 text-amber-300 border-amber-500/70",
  charging: "bg-emerald-500/10 text-emerald-300 border-emerald-500/70",
  error: "bg-rose-500/10 text-rose-300 border-rose-500/70",
};

export default function BotCard({ bot }) {
  const batteryColor =
    bot.battery < 20
      ? "bg-rose-500"
      : bot.battery < 50
        ? "bg-amber-400"
        : "bg-emerald-500";

  const statusClass = statusColorMap[bot.status] || statusColorMap.idle;

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col gap-3 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-xs font-mono text-slate-500">BOT ID</span>
          <span className="text-lg font-semibold text-slate-100">
            {bot.name}
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-500">
          {bot.lastUpdated}
        </span>
      </div>

      {/* Status Row */}
      <div className="flex items-center justify-between text-xs font-mono">
        <div className={`px-2 py-1 rounded-md border ${statusClass}`}>
          STATUS: {bot.status.toUpperCase()}
        </div>
        <div className="text-slate-400">
          SPEED:{" "}
          <span className="text-slate-100">
            {bot.speed} m/s
          </span>
        </div>
      </div>

      {/* Task */}
      <div className="text-xs font-mono text-slate-400">
        TASK:{" "}
        <span className="text-slate-100">
          {bot.currentTask || "—"}
        </span>
      </div>

      {/* Battery */}
      <div>
        <div className="flex justify-between items-center text-[11px] font-mono text-slate-400 mb-1">
          <span>BATTERY</span>
          <span className="text-slate-100">{bot.battery}%</span>
        </div>
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className={`${batteryColor} h-2 transition-all`}
            style={{ width: `${bot.battery}%` }}
          />
        </div>
      </div>
    </div>
  );
}
