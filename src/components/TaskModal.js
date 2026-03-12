import { useState } from "react";
import { useTask } from "../context/TaskContext";

const PRIORITY_CONFIG = {
  high: { label: "High", dot: "bg-red-400" },
  medium: { label: "Medium", dot: "bg-amber-400" },
  low: { label: "Low", dot: "bg-emerald-400" },
};

const TAG_COLORS = [
  "bg-violet-500/20 text-violet-300 border-violet-500/30",
  "bg-sky-500/20 text-sky-300 border-sky-500/30",
  "bg-pink-500/20 text-pink-300 border-pink-500/30",
  "bg-teal-500/20 text-teal-300 border-teal-500/30",
];

export default function TaskModal({ task, onClose }) {
  const { updateTask, deleteTask, COLUMNS } = useTask();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    tags: (task.tags || []).join(", "),
    deadline: task.deadline || "",
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSave = () => {
    const tags = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    updateTask(task.id, { ...form, tags });
    setEditing(false);
  };

  const handleDelete = () => {
    deleteTask(task.id);
    onClose();
  };

  const inputCls =
    "w-full bg-[#12141a] border border-white/[0.08] rounded-lg px-3 py-2 text-[13px] text-white/80 placeholder-white/20 focus:outline-none focus:border-violet-500/50 transition-colors";
  const labelCls = "block text-[10px] font-semibold tracking-widest uppercase text-white/25 mb-1";

  const prio = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.low;
  const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== "Done";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-[#16181f] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">

        {/* Header bar */}
        <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className={`w-2 h-2 rounded-full ${prio.dot}`} />
            <span className="text-[11px] font-semibold tracking-widest uppercase text-white/30">
              {prio.label} Priority
            </span>
            {isOverdue && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30">
                Overdue
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-white/40 hover:text-white/70 transition-all"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
          {editing ? (
            <>
              <div>
                <label className={labelCls}>Title</label>
                <input className={inputCls} value={form.title} onChange={(e) => set("title", e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Description</label>
                <textarea
                  className={inputCls + " resize-none h-24"}
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Status</label>
                  <select className={inputCls} value={form.status} onChange={(e) => set("status", e.target.value)}>
                    {COLUMNS.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Priority</label>
                  <select className={inputCls} value={form.priority} onChange={(e) => set("priority", e.target.value)}>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Tags</label>
                  <input className={inputCls} value={form.tags} onChange={(e) => set("tags", e.target.value)} placeholder="tag1, tag2" />
                </div>
                <div>
                  <label className={labelCls}>Deadline</label>
                  <input type="date" className={inputCls} value={form.deadline} onChange={(e) => set("deadline", e.target.value)} />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="text-[18px] font-bold text-white leading-snug">{task.title}</h2>
                {task.description && (
                  <p className="text-[13px] text-white/45 leading-relaxed mt-2">{task.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className={labelCls}>Status</span>
                  <div className="text-[13px] text-white/70 font-medium">{task.status}</div>
                </div>
                <div>
                  <span className={labelCls}>Deadline</span>
                  <div className={`text-[13px] font-medium ${isOverdue ? "text-red-400" : "text-white/70"}`}>
                    {task.deadline
                      ? new Date(task.deadline).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
                      : "—"}
                  </div>
                </div>
              </div>

              {task.tags?.length > 0 && (
                <div>
                  <span className={labelCls}>Tags</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {task.tags.map((tag, i) => (
                      <span key={tag} className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${TAG_COLORS[i % TAG_COLORS.length]}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/[0.06] flex items-center justify-between shrink-0">
          <button
            onClick={handleDelete}
            className="text-[11px] font-semibold text-red-500/60 hover:text-red-400 transition-colors"
          >
            Delete task
          </button>
          <div className="flex gap-2">
            {editing ? (
              <>
                <button
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 rounded-lg border border-white/[0.08] text-[12px] font-semibold text-white/40 hover:text-white/60 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-[12px] font-bold text-white transition-all shadow-lg shadow-violet-900/40"
                >
                  Save Changes
                </button>
              </>
            ) : (
              <button
                onClick={() => setEditing(true)}
                className="px-4 py-2 rounded-lg border border-violet-500/30 bg-violet-500/10 text-[12px] font-semibold text-violet-300 hover:bg-violet-500/20 transition-all"
              >
                Edit Task
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}