import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

const COLUMN_CONFIG = {
  "To Do": {
    dot: "text-slate-400",
    badge: "bg-slate-500/15 text-slate-400",
    accent: "border-slate-500/20",
    icon: "○",
  },
  "In Progress": {
    dot: "text-amber-400",
    badge: "bg-amber-500/15 text-amber-400",
    accent: "border-amber-500/20",
    icon: "◑",
  },
  "Done": {
    dot: "text-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-400",
    accent: "border-emerald-500/20",
    icon: "●",
  },
};

export default function Column({ status, tasks, onCardClick }) {
  const cfg = COLUMN_CONFIG[status] || COLUMN_CONFIG["To Do"];
  const taskIds = tasks.map((t) => t.id);

  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div className="flex flex-col min-w-0">
      {/* Column header */}
      <div className="flex items-center gap-2.5 mb-4 px-1">
        <span className={`text-base leading-none ${cfg.dot}`}>{cfg.icon}</span>
        <h2 className="text-[13px] font-bold text-white/80 tracking-tight">{status}</h2>
        <span className={`ml-auto text-[11px] font-bold px-2 py-0.5 rounded-full ${cfg.badge}`}>
          {tasks.length}
        </span>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={`flex-1 min-h-[120px] rounded-xl border transition-all duration-200 p-2
          ${isOver
            ? `${cfg.accent} bg-white/[0.03] border-dashed`
            : "border-white/[0.04] bg-white/[0.015]"
          }`}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onClick={onCardClick} />
            ))}
          </div>
        </SortableContext>

        {tasks.length === 0 && (
          <div className="flex items-center justify-center h-24">
            <p className="text-[11px] text-white/15 font-medium tracking-wide">Drop tasks here</p>
          </div>
        )}
      </div>
    </div>
  );
}