import { useState } from "react";
import { useTask } from "../context/TaskContext";

const DEFAULT_FORM = {
  title: "",
  description: "",
  status: "To Do",
  priority: "medium",
  tags: "",
  deadline: "",
};

export default function TaskForm({ onClose }) {
  const { addTask, COLUMNS } = useTask();
  const [form, setForm] = useState(DEFAULT_FORM);
  const [error, setError] = useState("");

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Task title is required.");
      return;
    }
    const tags = form.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    addTask({ ...form, tags });
    onClose();
  };

  const inputCls =
    "w-full bg-[#12141a] border border-white/[0.08] rounded-lg px-3 py-2.5 text-[13px] text-white/80 placeholder-white/20 focus:outline-none focus:border-violet-500/50 transition-colors";

  const labelCls = "block text-[11px] font-semibold tracking-widest uppercase text-white/30 mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-[#16181f] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/[0.06] flex items-center justify-between">
          <div>
            <h2 className="text-[15px] font-bold text-white tracking-tight">New Task</h2>
            <p className="text-[11px] text-white/30 mt-0.5">Fill in the details below</p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-white/40 hover:text-white/70 transition-all"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {error && (
            <div className="text-[11px] text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <div>
            <label className={labelCls}>Title *</label>
            <input
              className={inputCls}
              placeholder="Task title..."
              value={form.title}
              onChange={(e) => { set("title", e.target.value); setError(""); }}
              autoFocus
            />
          </div>

          <div>
            <label className={labelCls}>Description</label>
            <textarea
              className={inputCls + " resize-none h-20"}
              placeholder="What needs to be done?"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Status</label>
              <select
                className={inputCls}
                value={form.status}
                onChange={(e) => set("status", e.target.value)}
              >
                {COLUMNS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Priority</label>
              <select
                className={inputCls}
                value={form.priority}
                onChange={(e) => set("priority", e.target.value)}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Tags (comma separated)</label>
              <input
                className={inputCls}
                placeholder="design, frontend..."
                value={form.tags}
                onChange={(e) => set("tags", e.target.value)}
              />
            </div>
            <div>
              <label className={labelCls}>Deadline</label>
              <input
                type="date"
                className={inputCls}
                value={form.deadline}
                onChange={(e) => set("deadline", e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-white/[0.08] text-[12px] font-semibold text-white/40 hover:text-white/60 hover:border-white/[0.15] transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-[12px] font-bold text-white tracking-wide transition-all shadow-lg shadow-violet-900/40"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}