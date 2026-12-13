import React from 'react'
import TaskCard from './TaskCard'

export default function KanbanColumn({ column, tasks, onMove, onDelete }) {
  return (
    <section className="bg-slate-200/75 border border-slate-300/80 rounded-2xl p-4 flex flex-col min-h-[420px]">
      <div className={`flex items-center justify-between pb-3 mb-3.5 border-b-2 ${column.borderClass}`}>
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${column.dotClass}`} />
          <h2 className="text-sm font-bold text-slate-900">{column.title}</h2>
        </div>
        <span className="bg-white text-slate-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-slate-300">
          {tasks.length}
        </span>
      </div>

      <div className="space-y-3 flex-1">
        {tasks.length === 0 ? (
          <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center text-xs text-slate-500">
            Bu sütunda eşleşen görev bulunmuyor.
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onMove={onMove} onDelete={onDelete} />
          ))
        )}
      </div>
    </section>
  )
}
