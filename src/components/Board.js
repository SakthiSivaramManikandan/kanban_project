import { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import { useTask } from "../context/TaskContext";
import Column from "./Column";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";
import TaskForm from "./TaskForm";

export default function Board() {
  const { tasks, COLUMNS, getTasksByStatus, moveTask } = useTask();
  const [activeTask, setActiveTask] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const handleDragStart = ({ active }) => {
    const task = tasks.find((t) => t.id === active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;

    const draggedTask = tasks.find((t) => t.id === active.id);
    if (!draggedTask) return;

    if (COLUMNS.includes(over.id)) {
      if (draggedTask.status !== over.id) moveTask(draggedTask.id, over.id);
      return;
    }

    const overTask = tasks.find((t) => t.id === over.id);
    if (!overTask) return;
    if (draggedTask.status !== overTask.status) moveTask(draggedTask.id, overTask.status);
  };

  const filtered = (status) => {
    const col = getTasksByStatus(status);
    if (!search.trim()) return col;
    const q = search.toLowerCase();
    return col.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q) ||
        t.tags?.some((tag) => tag.toLowerCase().includes(q))
    );
  };

  const totalDone = getTasksByStatus("Done").length;
  const totalAll = tasks.length;
  const progress = totalAll > 0 ? Math.round((totalDone / totalAll) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#0e1015] text-white">
      {/* Top nav */}
      <header className="border-b border-white/[0.06] bg-[#0e1015]/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center text-[12px] font-black">
              K
            </div>
            <span className="text-[15px] font-bold tracking-tight text-white/90">Kanban</span>
            <span className="hidden sm:flex items-center gap-1.5 ml-3 text-[11px] text-white/25 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {totalDone}/{totalAll} done
            </span>
          </div>

          {/* Progress bar */}
          <div className="hidden md:flex items-center gap-3 flex-1 max-w-xs">
            <div className="flex-1 h-1 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-emerald-400 rounded-full transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-white/25 w-8 text-right">{progress}%</span>
          </div>

          {/* Search */}
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white/[0.05] border border-white/[0.07] rounded-lg pl-8 pr-3 py-1.5 text-[12px] text-white/60 placeholder-white/20 focus:outline-none focus:border-violet-500/40 w-40 transition-all focus:w-52"
            />
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-violet-600 hover:bg-violet-500 rounded-lg text-[12px] font-bold text-white transition-all shadow-lg shadow-violet-900/30 shrink-0"
          >
            <span className="text-[16px] leading-none">+</span>
            New Task
          </button>
        </div>
      </header>

      {/* Board */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLUMNS.map((col) => (
              <Column
                key={col}
                status={col}
                tasks={filtered(col)}
                onCardClick={setSelectedTask}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask ? (
              <div className="rotate-2 scale-105 opacity-90 pointer-events-none">
                <TaskCard task={activeTask} onClick={() => {}} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>

      {selectedTask && (
        <TaskModal task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
      {showForm && <TaskForm onClose={() => setShowForm(false)} />}
    </div>
  );
}