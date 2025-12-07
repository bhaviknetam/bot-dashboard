import React from "react";

export default function CardStat({ title, value, subtitle }) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col justify-between">
      <div className="text-[11px] font-mono text-slate-500 mb-2">
        {title.toUpperCase()}
      </div>
      <div className="text-3xl font-semibold text-slate-100 leading-none">
        {value}
      </div>
      {subtitle && (
        <div className="mt-2 text-[11px] text-slate-500 font-mono">
          {subtitle}
        </div>
      )}
    </div>
  );
}
