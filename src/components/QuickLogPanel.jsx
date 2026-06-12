import { Zap } from 'lucide-react'
import { QUICK_MEALS } from '../data/targets'

export default function QuickLogPanel({ onAdd }) {
  function handleQuickLog(qm) {
    const now = new Date()
    const time = now.toTimeString().slice(0, 5)
    onAdd({
      id: Date.now().toString(),
      name: qm.name,
      time,
      isQuickMeal: true,
      description: qm.description,
      items: [
        {
          name: qm.description,
          amount: '',
          unit: '',
          kcal: qm.kcal,
          p: qm.p,
          c: qm.c,
          f: qm.f,
        },
      ],
    })
  }

  return (
    <div className="px-4 mt-2 mb-1">
      <div className="flex items-center gap-1.5 mb-2">
        <Zap size={14} className="text-amber-400" />
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Quick log</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
        {QUICK_MEALS.map(qm => (
          <button
            key={qm.id}
            onClick={() => handleQuickLog(qm)}
            className="flex-none bg-gray-800 active:bg-gray-700 rounded-xl px-3 py-2.5 text-left"
          >
            <div className="text-sm font-medium text-white whitespace-nowrap">{qm.name}</div>
            <div className="text-xs text-emerald-400 mt-0.5 tabular-nums">{qm.kcal} kcal</div>
            <div className="text-xs text-gray-500 mt-0.5 tabular-nums">
              {Math.round(qm.p)}P · {Math.round(qm.c)}C · {Math.round(qm.f)}F
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
