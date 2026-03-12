import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useTask } from "../context/TaskContext";

const PRIORITY_CONFIG = {
  high: { label: "High", classes: "bg-red-500/15 text-red-400 border-red-500/30" },
  medium: { label: "Med", classes: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  low: { label: "Low", classes: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
};

const TAG_COLORS = [
  "bg-violet-500/20 text-violet-300 border-violet-500/30",
  "bg-sky-500/20 text-sky-300 border-sky-500/30",
  "bg-pink-500/20 text-pink-300 border-pink-500/30",
  "bg-teal-500/20 text-teal-300 border-teal-500/30",
];

export default function TaskCard({ task, onClick }) {
  const { deleteTask } = useTask();
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
    zIndex: isDragging ? 999 : "auto",
  };

  const prio = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.low;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (showConfirm) {
      deleteTask(task.id);
    } else {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 2500);
    }
  };

  const isOverdue =
    task.deadline && new Date(task.deadline) < new Date() && task.status !== "Done";

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group relative bg-[#1a1d23] border border-white/[0.07] rounded-xl p-4 cursor-pointer
        hover:border-white/[0.15] hover:bg-[#1e2128] transition-all duration-200
        shadow-[0_2px_8px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
      onClick={() => onClick(task)}
    >
      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        onClick={(e) => e.stopPropagation()}
        className="absolute top-3 right-3 opacity-0 group-hover:opacity-40 hover:!opacity-70
          cursor-grab active:cursor-grabbing transition-opacity p-1 rounded"
        title="Drag to move"
      >
        <svg width="12" height="16" viewBox="0 0 12 16" fill="currentColor" className="text-white">
          <circle cx="3" cy="3" r="1.5" /><circle cx="9" cy="3" r="1.5" />
          <circle cx="3" cy="8" r="1.5" /><circle cx="9" cy="8" r="1.5" />
          <circle cx="3" cy="13" r="1.5" /><circle cx="9" cy="13" r="1.5" />
        </svg>
      </div>

      {/* Priority badge */}
      <div className="flex items-start gap-2 mb-3">
        <span className={`text-[10px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full border ${prio.classes}`}>
          {prio.label}
        </span>
        {isOverdue && (
          <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full border bg-red-600/20 text-red-400 border-red-600/30">
            Overdue
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-[13px] font-semibold text-white/90 leading-snug mb-1.5 pr-6">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-[11px] text-white/35 leading-relaxed line-clamp-2 mb-3">
          {task.description}
        </p>
      )}

      {/* Tags */}
      {task.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {task.tags.map((tag, i) => (
            <span
              key={tag}
              className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${TAG_COLORS[i % TAG_COLORS.length]}`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-2">
        {task.deadline ? (
          <span className={`text-[10px] font-mono ${isOverdue ? "text-red-400" : "text-white/30"}`}>
            📅 {new Date(task.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        ) : (
          <span />
        )}

        <button
          onClick={handleDelete}
          className={`text-[10px] font-semibold transition-all duration-200 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100
            ${showConfirm
              ? "text-red-400 bg-red-500/20 border border-red-500/40"
              : "text-white/30 hover:text-red-400"
            }`}
        >
          {showConfirm ? "Confirm?" : "Delete"}
        </button>
      </div>
    </div>
  );
}