import React from 'react'
import { Trash2, ArrowRight, ArrowLeft } from 'lucide-react'

const CATEGORY_STYLES = {
  Planlama: 'bg-slate-100 text-slate-700',
  Geliştirme: 'bg-blue-100 text-blue-700',
  'Kalite & Test': 'bg-teal-100 text-teal-700',
  Dokümantasyon: 'bg-violet-100 text-violet-700',
}

const PRIORITY_STYLES = {
  Yüksek: 'bg-red-100 text-red-700',
  Orta: 'bg-amber-100 text-amber-700',
  Düşük: 'bg-emerald-100 text-emerald-700',
}

export default function TaskCard({ task, onMove, onDelete }) {
  const catStyle = CATEGORY_STYLES[task.category] || 'bg-slate-100 text-slate-700'
  const prioStyle = PRIORITY_STYLES[task.priority] || 'bg-slate-100 text-slate-700'

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${catStyle}`}>
          {task.category}
        </span>
        <div className="flex items-center gap-1.5">
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md ${prioStyle}`}>
            {task.priority} Öncelik
          </span>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label="Görevi sil"
            className="text-slate-400 hover:text-red-600 p-1 rounded transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <h3 className="text-sm font-bold text-slate-900 mb-1.5">{task.title}</h3>
      <p className="text-xs text-slate-600 leading-relaxed mb-3">{task.description}</p>

      <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
        <span className="text-[11px] font-semibold text-slate-500">
          {task.status === 'done' ? 'Tamamlandı' : 'Son Tarih'}: {task.dueDate || 'Belirtilmedi'}
        </span>

        <div className="flex items-center gap-1.5">
          {task.status === 'in_progress' && (
            <button
              type="button"
              onClick={() => onMove(task.id, 'planned')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md transition"
            >
              <ArrowLeft className="w-3 h-3" /> Geri
            </button>
          )}

          {task.status === 'planned' && (
            <button
              type="button"
              onClick={() => onMove(task.id, 'in_progress')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md transition"
            >
              Başlat <ArrowRight className="w-3 h-3" />
            </button>
          )}

          {task.status === 'in_progress' && (
            <button
              type="button"
              onClick={() => onMove(task.id, 'done')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-md transition"
            >
              Tamamla <ArrowRight className="w-3 h-3" />
            </button>
          )}

          {task.status === 'done' && (
            <button
              type="button"
              onClick={() => onMove(task.id, 'in_progress')}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-md transition"
            >
              <ArrowLeft className="w-3 h-3" /> Geri Al
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
