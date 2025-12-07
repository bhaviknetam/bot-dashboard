import React, { useEffect } from "react";
import { useTaskStore } from "../store/taskStore";

export default function TaskCenter() {
    const tasks = useTaskStore((s) => s.tasks);
    const addTask = useTaskStore((s) => s.addTask);
    const removeTask = useTaskStore((s) => s.removeTask);

    const [pickup, setPickup] = React.useState("");
    const [drop, setDrop] = React.useState("");
    const [priority, setPriority] = React.useState("medium");
    const [comments, setComments] = React.useState("");

    useEffect(() => {
        const id = setInterval(() => {
            if (tasks.length > 0) removeTask();
        }, 3000);
        return () => clearInterval(id);
    }, [tasks]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!pickup || !drop) return alert("Pickup & Drop required");

        addTask({
            pickup,
            drop,
            priority,
            comments,
            createdAt: Date.now(),
        });

        setPickup("");
        setDrop("");
        setPriority("medium");
        setComments("");
    };

    return (
        <div className="py-6">
            <h2 className="text-2xl font-semibold text-slate-100 mb-6">
                Allocation & Queue
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* LEFT PANEL — CREATE TASK */}
                <form
                    onSubmit={handleSubmit}
                    className="
            bg-slate-900 border border-slate-700 rounded-xl 
            p-6 shadow-lg flex flex-col gap-4
          "
                >
                    <div className="text-xs font-mono text-emerald-400">
                        TASK CREATION MODULE
                    </div>

                    <input
                        className="p-3 rounded-lg bg-slate-800 border border-slate-700 
                       text-slate-200 placeholder:text-slate-500 font-mono"
                        placeholder="Pickup Location"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                    />

                    <input
                        className="p-3 rounded-lg bg-slate-800 border border-slate-700 
                       text-slate-200 placeholder:text-slate-500 font-mono"
                        placeholder="Drop Location"
                        value={drop}
                        onChange={(e) => setDrop(e.target.value)}
                    />

                    <select
                        className="p-3 rounded-lg bg-slate-800 border border-slate-700 
                       text-slate-200 font-mono"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                    </select>

                    <textarea
                        className="p-3 rounded-lg bg-slate-800 border border-slate-700 
                       text-slate-200 placeholder:text-slate-500 font-mono"
                        placeholder="Comments (optional)"
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                    />

                    <button
                        type="submit"
                        className="
              mt-2 py-3 rounded-lg bg-gradient-to-r 
              from-emerald-500 to-blue-500 
              text-slate-900 font-bold transition hover:opacity-90
            "
                    >
                        Create Task
                    </button>
                </form>

                {/* RIGHT PANEL — TASK QUEUE */}
                <div
                    className="
            bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-lg
            flex flex-col
          "
                >
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <div className="text-xs font-mono text-blue-400">TASK QUEUE</div>
                            <div className="text-slate-300 text-xs font-mono">
                                Active Tasks: {tasks.length}
                            </div>
                        </div>
                        <div className="text-xs text-slate-500 font-mono">
                            AUTO-ASSIGN EVERY 3s
                        </div>
                    </div>

                    {/* NO TASKS */}
                    {tasks.length === 0 && (
                        <div className="text-slate-500 text-sm font-mono text-center mt-10">
                            No pending tasks. New tasks will appear here.
                        </div>
                    )}

                    {/* TASK LIST */}
                    <div className="flex flex-col gap-3 overflow-y-auto pr-2">
                        {tasks.map((t, index) => (
                            <div
                                key={index}
                                className="
                  bg-slate-800 border border-slate-700 rounded-lg p-4
                  flex justify-between items-start shadow-sm
                "
                            >
                                <div className="font-mono text-sm text-slate-300">
                                    <div>
                                        <span className="text-slate-500">FROM:</span>{" "}
                                        {t.pickup}
                                    </div>
                                    <div>
                                        <span className="text-slate-500">TO:</span>{" "}
                                        {t.drop}
                                    </div>
                                    <div>
                                        <span className="text-slate-500">PRIORITY:</span>{" "}
                                        {t.priority.toUpperCase()}
                                    </div>
                                </div>

                                <div className="text-[10px] font-mono text-slate-500 whitespace-nowrap">
                                    {new Date(t.createdAt).toLocaleTimeString()}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
