import React from 'react'

export default function StatsBar({ tasks }) {
  const total = tasks.length
  const planned = tasks.filter((t) => t.status === 'planned').length
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length
  const done = tasks.filter((t) => t.status === 'done').length
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0

  const cards = [
    {
      label: 'Toplam Görev',
      value: total,
      valueClass: 'text-slate-900',
      badge: 'LocalStorage Senkron',
      badgeClass: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Planlandı',
      value: planned,
      valueClass: 'text-slate-600',
      badge: 'Beklemede',
      badgeClass: 'bg-slate-100 text-slate-600',
    },
    {
      label: 'Devam Ediyor',
      value: inProgress,
      valueClass: 'text-amber-600',
      badge: 'Aktif Sprint',
      badgeClass: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Tamamlandı',
      value: done,
      valueClass: 'text-emerald-600',
      badge: `%${completionRate} Tamamlandı`,
      badgeClass: 'bg-emerald-50 text-emerald-700',
    },
  ]

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white border border-slate-200 rounded-xl px-4 py-3.5 shadow-sm flex items-center justify-between"
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{card.label}</p>
            <p className={`text-2xl font-bold mt-0.5 ${card.valueClass}`}>{card.value}</p>
          </div>
          <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${card.badgeClass}`}>
            {card.badge}
          </span>
        </div>
      ))}
    </section>
  )
}
