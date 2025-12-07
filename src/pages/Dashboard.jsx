import React from "react";
import CardStat from "../components/CardStat";
import { useBotStore } from "../store/botStore";
import { useTaskStore } from "../store/taskStore";

export default function Dashboard() {
  const bots = useBotStore((s) => s.bots);
  const tasks = useTaskStore((s) => s.tasks);

  const idle = bots.filter((b) => b.status === "idle").length;
  const errors = bots.filter((b) => b.status === "error").length;

  const activeTasks = tasks.length;
  const pendingTasks = tasks.length;

  return (
    <div className="py-6">
      <div className="mb-6">
        <div className="text-xs font-mono text-emerald-400">SYSTEM OVERVIEW</div>
        <h2 className="text-2xl font-semibold text-slate-100">
          Control Panel
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          High-level metrics for bots and task queue.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <CardStat
          title="Total Bots"
          value={bots.length}
          subtitle="Registered mobile units"
        />
        <CardStat
          title="Active Tasks"
          value={activeTasks}
          subtitle="Tasks in scheduling pipeline"
        />
        <CardStat
          title="Idle Bots"
          value={idle}
          subtitle="Available for allocation"
        />
        <CardStat
          title="Bots in Error"
          value={errors}
          subtitle="Require manual intervention"
        />
        <CardStat
          title="Pending Tasks"
          value={pendingTasks}
          subtitle="Awaiting assignment/completion"
        />
      </div>
    </div>
  );
}
