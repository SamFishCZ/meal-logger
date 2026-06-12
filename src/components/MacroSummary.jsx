import MacroBar from './MacroBar'
import { sumMacros } from '../data/foods'
import { getDayType } from '../data/targets'

export default function MacroSummary({ meals, dayTypeId }) {
  const target = getDayType(dayTypeId)
  const allItems = meals.flatMap(m => m.items)
  const totals = sumMacros(allItems)

  const remaining = {
    kcal: Math.round(target.kcal - totals.kcal),
    p:    Math.round(target.p    - totals.p),
    c:    Math.round(target.c    - totals.c),
    f:    Math.round(target.f    - totals.f),
  }

  return (
    <div className="bg-gray-800/60 mx-4 my-3 rounded-2xl p-4 space-y-3">
      <MacroBar label="Calories (kcal)" current={totals.kcal} target={target.kcal} color="kcal" />
      <MacroBar label="Protein (g)"     current={totals.p}    target={target.p}    color="protein" />
      <MacroBar label="Carbs (g)"       current={totals.c}    target={target.c}    color="carbs" />
      <MacroBar label="Fat (g)"         current={totals.f}    target={target.f}    color="fat" />

      <div className="grid grid-cols-4 gap-1 pt-1 border-t border-gray-700/50 mt-1">
        {[
          { label: 'kcal left', value: remaining.kcal, color: 'text-emerald-400' },
          { label: 'P left',    value: remaining.p,    color: 'text-blue-400'    },
          { label: 'C left',    value: remaining.c,    color: 'text-amber-400'   },
          { label: 'F left',    value: remaining.f,    color: 'text-yellow-400'  },
        ].map(({ label, value, color }) => (
          <div key={label} className="text-center">
            <div className={`text-base font-bold tabular-nums ${value < 0 ? 'text-red-400' : color}`}>
              {value < 0 ? '+' : ''}{value < 0 ? Math.abs(value) : value}
            </div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
