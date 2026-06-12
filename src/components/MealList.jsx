import { useState } from 'react'
import { Trash2, ChevronDown, ChevronUp, Zap } from 'lucide-react'

function MacroPill({ value, label, color }) {
  const colors = {
    kcal:    'bg-emerald-900/50 text-emerald-300',
    protein: 'bg-blue-900/50 text-blue-300',
    carbs:   'bg-amber-900/50 text-amber-300',
    fat:     'bg-yellow-900/50 text-yellow-300',
  }
  return (
    <span className={`inline-flex items-baseline gap-0.5 px-2 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}>
      {Math.round(value * 10) / 10}
      <span className="text-[10px] opacity-70">{label}</span>
    </span>
  )
}

function MealCard({ meal, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const totals = meal.items.reduce(
    (a, i) => ({ kcal: a.kcal + i.kcal, p: a.p + i.p, c: a.c + i.c, f: a.f + i.f }),
    { kcal: 0, p: 0, c: 0, f: 0 }
  )

  return (
    <div className="bg-gray-800 rounded-2xl overflow-hidden">
      <div
        className="flex items-center gap-3 px-4 py-3 active:bg-gray-750"
        onClick={() => setExpanded(e => !e)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            {meal.isQuickMeal && <Zap size={12} className="text-amber-400 flex-none" />}
            <span className="font-medium text-white truncate">{meal.name}</span>
            <span className="text-gray-500 text-xs flex-none">{meal.time}</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-1.5">
            <MacroPill value={totals.kcal} label="kcal" color="kcal" />
            <MacroPill value={totals.p}    label="P"    color="protein" />
            <MacroPill value={totals.c}    label="C"    color="carbs" />
            <MacroPill value={totals.f}    label="F"    color="fat" />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={e => { e.stopPropagation(); onDelete(meal.id) }}
            className="p-2 text-gray-600 active:text-red-400 rounded-full"
            aria-label="Delete meal"
          >
            <Trash2 size={16} />
          </button>
          {expanded ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
        </div>
      </div>

      {expanded && (
        <div className="border-t border-gray-700/50 px-4 pb-3 pt-2 space-y-1.5">
          {meal.isQuickMeal && meal.description && (
            <p className="text-xs text-gray-500 italic mb-2">{meal.description}</p>
          )}
          {meal.items.map((item, i) => (
            <div key={i} className="flex justify-between items-baseline text-sm">
              <span className="text-gray-300">{item.name}</span>
              <span className="text-gray-500 text-xs tabular-nums">
                {item.amount}{item.unit ?? 'g'}
                {' · '}
                <span className="text-emerald-400">{Math.round(item.kcal)}</span>kcal
                {' '}
                <span className="text-blue-400">{Math.round(item.p * 10) / 10}P</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function MealList({ meals, onDelete }) {
  if (meals.length === 0) {
    return (
      <div className="text-center py-12 text-gray-600">
        <div className="text-4xl mb-3">🍽</div>
        <div className="text-sm">No meals logged yet</div>
        <div className="text-xs mt-1">Tap + to add your first meal</div>
      </div>
    )
  }

  return (
    <div className="px-4 space-y-2">
      {meals.map(meal => (
        <MealCard key={meal.id} meal={meal} onDelete={onDelete} />
      ))}
    </div>
  )
}
