import React from "react";

export default function ChartCard({ title, children }) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
      <div className="text-xs font-mono text-slate-500 mb-2">
        {title.toUpperCase()}
      </div>
      <div className="h-[260px]">{children}</div>
    </div>
  );
}
