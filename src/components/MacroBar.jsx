export default function MacroBar({ label, current, target, color }) {
  const pct = Math.min((current / target) * 100, 100)
  const over = current > target

  const trackColors = {
    kcal:    'bg-emerald-900/50',
    protein: 'bg-blue-900/50',
    carbs:   'bg-amber-900/50',
    fat:     'bg-yellow-900/50',
  }
  const fillColors = {
    kcal:    over ? 'bg-red-400' : 'bg-emerald-400',
    protein: over ? 'bg-red-400' : 'bg-blue-400',
    carbs:   over ? 'bg-red-400' : 'bg-amber-400',
    fat:     over ? 'bg-red-400' : 'bg-yellow-400',
  }
  const textColors = {
    kcal:    over ? 'text-red-400' : 'text-emerald-400',
    protein: over ? 'text-red-400' : 'text-blue-400',
    carbs:   over ? 'text-red-400' : 'text-amber-400',
    fat:     over ? 'text-red-400' : 'text-yellow-400',
  }

  return (
    <div>
      <div className="flex justify-between items-baseline mb-1">
        <span className="text-xs text-gray-400 uppercase tracking-wide">{label}</span>
        <span className={`text-sm font-semibold tabular-nums ${textColors[color]}`}>
          {Math.round(current)}<span className="text-gray-500 font-normal text-xs"> / {target}</span>
        </span>
      </div>
      <div className={`h-2 rounded-full ${trackColors[color]}`}>
        <div
          className={`h-2 rounded-full transition-all duration-300 ${fillColors[color]}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
