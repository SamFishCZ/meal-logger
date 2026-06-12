import { useState } from 'react'
import { X, ChevronRight, ChevronLeft, Check, SkipForward, PenLine } from 'lucide-react'
import { FOOD_DB, CATEGORY_META, calcMacros, sumMacros } from '../data/foods'

const STEPS = ['proteins', 'carbs', 'fats', 'veg']

// ── Category step ─────────────────────────────────────────────────────────────
function CategoryStep({ categoryKey, selections, onChange }) {
  const foods = FOOD_DB[categoryKey]
  const meta  = CATEGORY_META[categoryKey]

  function toggle(foodId) {
    if (selections.find(s => s.foodId === foodId)) {
      onChange(selections.filter(s => s.foodId !== foodId))
    } else {
      onChange([...selections, { foodId, grams: '' }])
    }
  }

  function setGrams(foodId, val) {
    onChange(selections.map(s => s.foodId === foodId ? { ...s, grams: val } : s))
  }

  const accentBorder = {
    blue:   'border-blue-500 bg-blue-500/10',
    amber:  'border-amber-500 bg-amber-500/10',
    yellow: 'border-yellow-500 bg-yellow-500/10',
    green:  'border-green-500 bg-green-500/10',
  }
  const accentCheck = {
    blue:   'bg-blue-500 border-blue-500',
    amber:  'bg-amber-500 border-amber-500',
    yellow: 'bg-yellow-500 border-yellow-500',
    green:  'bg-green-500 border-green-500',
  }

  return (
    <div className="space-y-2">
      {foods.map(food => {
        const sel = selections.find(s => s.foodId === food.id)
        const checked = !!sel
        const grams = sel?.grams ?? ''
        const preview = grams !== '' && !isNaN(Number(grams)) && Number(grams) > 0
          ? calcMacros(food, Number(grams))
          : null

        return (
          <div
            key={food.id}
            className={`rounded-xl border transition-colors ${
              checked ? accentBorder[meta.color] : 'border-gray-700 bg-gray-800/60'
            }`}
          >
            <div
              className="flex items-center gap-3 px-3 py-3 cursor-pointer"
              onClick={() => toggle(food.id)}
            >
              {/* checkbox */}
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-none transition-colors ${
                checked ? accentCheck[meta.color] : 'border-gray-600'
              }`}>
                {checked && <Check size={12} strokeWidth={3} className="text-white" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white">{food.name}</div>
                {food.hint && <div className="text-xs text-gray-500">{food.hint}</div>}
              </div>
              <div className="text-xs text-gray-500 tabular-nums flex-none">
                {food.kcal} kcal / 100{food.unit === 'ml' ? 'ml' : 'g'}
              </div>
            </div>

            {checked && (
              <div className="px-3 pb-3 pt-0 flex items-center gap-3">
                <div className="flex-1 flex items-center gap-2 bg-gray-900/50 rounded-lg px-3 py-2">
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder={food.unit === 'ml' ? 'ml' : 'grams'}
                    value={grams}
                    onChange={e => setGrams(food.id, e.target.value)}
                    onClick={e => e.stopPropagation()}
                    className="flex-1 bg-transparent text-white text-base outline-none w-0 min-w-0"
                  />
                  <span className="text-gray-500 text-sm">{food.unit === 'ml' ? 'ml' : 'g'}</span>
                </div>
                {preview && (
                  <div className="text-xs tabular-nums text-right space-y-0.5">
                    <div className="text-emerald-400 font-medium">{Math.round(preview.kcal)} kcal</div>
                    <div className="text-gray-400">
                      {Math.round(preview.p)}P · {Math.round(preview.c)}C · {Math.round(preview.f)}F
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ── Manual entry ──────────────────────────────────────────────────────────────
function ManualEntry({ value, onChange }) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-400">Enter macros directly for this meal.</p>
      {[
        { key: 'kcal', label: 'Calories', unit: 'kcal', color: 'text-emerald-400' },
        { key: 'p',    label: 'Protein',  unit: 'g',    color: 'text-blue-400'    },
        { key: 'c',    label: 'Carbs',    unit: 'g',    color: 'text-amber-400'   },
        { key: 'f',    label: 'Fat',      unit: 'g',    color: 'text-yellow-400'  },
      ].map(({ key, label, unit, color }) => (
        <div key={key} className="flex items-center gap-3 bg-gray-800 rounded-xl px-4 py-3">
          <span className="text-sm text-gray-400 w-20">{label}</span>
          <input
            type="number"
            inputMode="decimal"
            value={value[key] ?? ''}
            onChange={e => onChange({ ...value, [key]: e.target.value })}
            placeholder="0"
            className="flex-1 bg-transparent text-white text-right text-lg outline-none tabular-nums"
          />
          <span className={`text-sm w-8 text-right ${color}`}>{unit}</span>
        </div>
      ))}
    </div>
  )
}

// ── Summary ───────────────────────────────────────────────────────────────────
function SummaryStep({ stepSelections, mealName, manualEntry }) {
  const items = buildItems(stepSelections)
  const totals = manualEntry
    ? {
        kcal: Number(manualEntry.kcal) || 0,
        p:    Number(manualEntry.p)    || 0,
        c:    Number(manualEntry.c)    || 0,
        f:    Number(manualEntry.f)    || 0,
      }
    : sumMacros(items)

  return (
    <div className="space-y-3">
      <div className="bg-gray-800 rounded-xl p-4">
        <div className="text-center mb-3">
          <div className="text-lg font-bold text-white">{mealName || 'Meal'}</div>
        </div>
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: 'kcal', value: Math.round(totals.kcal), color: 'text-emerald-400' },
            { label: 'P',    value: Math.round(totals.p * 10) / 10, color: 'text-blue-400'    },
            { label: 'C',    value: Math.round(totals.c * 10) / 10, color: 'text-amber-400'   },
            { label: 'F',    value: Math.round(totals.f * 10) / 10, color: 'text-yellow-400'  },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-gray-700/50 rounded-lg py-2">
              <div className={`text-xl font-bold tabular-nums ${color}`}>{value}</div>
              <div className="text-xs text-gray-500">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {!manualEntry && items.length > 0 && (
        <div className="bg-gray-800 rounded-xl p-4 space-y-2">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Breakdown</div>
          {items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-gray-300">{item.name} <span className="text-gray-600">{item.amount}{item.unit}</span></span>
              <span className="text-gray-400 tabular-nums">{Math.round(item.kcal)} kcal</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function buildItems(stepSelections) {
  const items = []
  for (const [, sels] of Object.entries(stepSelections)) {
    for (const sel of sels) {
      const grams = Number(sel.grams)
      if (!grams || grams <= 0) continue
      const food  = Object.values(FOOD_DB).flat().find(f => f.id === sel.foodId)
      if (!food) continue
      const macros = calcMacros(food, grams)
      items.push({
        foodId: food.id,
        name:   food.name,
        amount: grams,
        unit:   food.unit === 'ml' ? 'ml' : 'g',
        ...macros,
      })
    }
  }
  return items
}

// ── Main MealBuilder ──────────────────────────────────────────────────────────
export default function MealBuilder({ onSave, onClose }) {
  const [stepIdx, setStepIdx]         = useState(0)
  const [mealName, setMealName]       = useState('')
  const [manualMode, setManualMode]   = useState(false)
  const [manualEntry, setManualEntry] = useState({ kcal: '', p: '', c: '', f: '' })
  const [stepSelections, setStepSelections] = useState({
    proteins: [],
    carbs:    [],
    fats:     [],
    veg:      [],
  })

  const currentCategory = STEPS[stepIdx]
  const meta = currentCategory ? CATEGORY_META[currentCategory] : null
  const isLastStep = stepIdx >= STEPS.length

  function updateSelections(cat, sels) {
    setStepSelections(prev => ({ ...prev, [cat]: sels }))
  }

  function handleSave() {
    const now  = new Date()
    const time = now.toTimeString().slice(0, 5)
    let items

    if (manualMode) {
      items = [{
        name:   mealName || 'Manual entry',
        amount: '',
        unit:   '',
        kcal: Number(manualEntry.kcal) || 0,
        p:    Number(manualEntry.p)    || 0,
        c:    Number(manualEntry.c)    || 0,
        f:    Number(manualEntry.f)    || 0,
      }]
    } else {
      items = buildItems(stepSelections)
    }

    if (items.length === 0) { onClose(); return }

    onSave({
      id:    Date.now().toString(),
      name:  mealName.trim() || 'Meal',
      time,
      isQuickMeal: false,
      items,
    })
  }

  const stepLabel = isLastStep
    ? 'Summary'
    : `${meta.emoji} ${meta.label}`

  const progressPct = ((stepIdx) / STEPS.length) * 100

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gray-900">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 pt-safe border-b border-gray-800">
        <button onClick={onClose} className="p-2 -ml-2 text-gray-400 active:text-white rounded-full">
          <X size={20} />
        </button>
        <div className="flex-1">
          <input
            type="text"
            value={mealName}
            onChange={e => setMealName(e.target.value)}
            placeholder="Meal name (optional)"
            className="bg-transparent text-white placeholder-gray-600 text-base outline-none w-full"
          />
        </div>
        {!manualMode && (
          <button
            onClick={() => setManualMode(true)}
            className="text-xs text-gray-500 flex items-center gap-1 p-2 active:text-gray-300"
          >
            <PenLine size={14} />
            Manual
          </button>
        )}
        {manualMode && (
          <button
            onClick={() => setManualMode(false)}
            className="text-xs text-emerald-400 p-2"
          >
            Guided
          </button>
        )}
      </div>

      {/* Progress bar */}
      {!manualMode && (
        <div className="h-1 bg-gray-800">
          <div
            className="h-1 bg-emerald-500 transition-all duration-300"
            style={{ width: `${isLastStep ? 100 : progressPct}%` }}
          />
        </div>
      )}

      {/* Step label */}
      {!manualMode && (
        <div className="px-4 py-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-white">
            {isLastStep ? 'Summary' : `Step ${stepIdx + 1} of ${STEPS.length} — ${stepLabel}`}
          </span>
          {!isLastStep && (
            <span className="text-xs text-gray-500">
              {STEPS.slice(stepIdx + 1).map(s => CATEGORY_META[s].emoji).join(' ')}
            </span>
          )}
        </div>
      )}

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {manualMode ? (
          <ManualEntry value={manualEntry} onChange={setManualEntry} />
        ) : isLastStep ? (
          <SummaryStep
            stepSelections={stepSelections}
            mealName={mealName}
            manualEntry={null}
          />
        ) : (
          <CategoryStep
            categoryKey={currentCategory}
            selections={stepSelections[currentCategory]}
            onChange={sels => updateSelections(currentCategory, sels)}
          />
        )}
      </div>

      {/* Footer nav */}
      <div className="border-t border-gray-800 px-4 py-3 pb-safe flex gap-3">
        {!manualMode && stepIdx > 0 && (
          <button
            onClick={() => setStepIdx(i => i - 1)}
            className="flex items-center gap-1 px-4 py-3 rounded-xl bg-gray-800 text-gray-300 active:bg-gray-700"
          >
            <ChevronLeft size={18} />
            Back
          </button>
        )}

        {!manualMode && !isLastStep && (
          <button
            onClick={() => setStepIdx(i => i + 1)}
            className="flex items-center gap-1 px-4 py-3 rounded-xl bg-gray-800 text-gray-400 active:bg-gray-700 ml-auto"
          >
            <SkipForward size={15} />
            Skip
          </button>
        )}

        {!manualMode && !isLastStep && (
          <button
            onClick={() => setStepIdx(i => i + 1)}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-white font-semibold active:bg-emerald-600"
          >
            Next
            <ChevronRight size={18} />
          </button>
        )}

        {(manualMode || isLastStep) && (
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-white font-semibold active:bg-emerald-600"
          >
            <Check size={18} />
            Save meal
          </button>
        )}
      </div>
    </div>
  )
}
