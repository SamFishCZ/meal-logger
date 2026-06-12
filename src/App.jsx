import { useState } from 'react'
import { Plus } from 'lucide-react'
import DayHeader from './components/DayHeader'
import MacroSummary from './components/MacroSummary'
import MealList from './components/MealList'
import QuickLogPanel from './components/QuickLogPanel'
import MealBuilder from './components/MealBuilder'
import { useDayLog } from './hooks/useDayLog'

export default function App() {
  const { date, setDate, dayLog, setDayType, addMeal, deleteMeal } = useDayLog()
  const [builderOpen, setBuilderOpen] = useState(false)

  function handleSaveMeal(meal) {
    addMeal(meal)
    setBuilderOpen(false)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col max-w-lg mx-auto">
      <DayHeader
        date={date}
        dayType={dayLog.dayType}
        onDateChange={setDate}
        onDayTypeChange={setDayType}
      />

      <div className="flex-1 overflow-y-auto pb-24">
        <MacroSummary meals={dayLog.meals} dayTypeId={dayLog.dayType} />

        <QuickLogPanel onAdd={addMeal} />

        <div className="mt-4 px-4 mb-2">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Meals · {dayLog.meals.length}
          </h2>
        </div>

        <MealList meals={dayLog.meals} onDelete={deleteMeal} />
      </div>

      {/* FAB */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg px-4 pb-6 pb-safe pointer-events-none">
        <div className="flex justify-end pointer-events-auto">
          <button
            onClick={() => setBuilderOpen(true)}
            className="w-14 h-14 rounded-full bg-emerald-500 shadow-xl shadow-emerald-500/30 flex items-center justify-center active:bg-emerald-600 active:scale-95 transition-transform"
            aria-label="Add meal"
          >
            <Plus size={26} strokeWidth={2.5} className="text-white" />
          </button>
        </div>
      </div>

      {builderOpen && (
        <MealBuilder
          onSave={handleSaveMeal}
          onClose={() => setBuilderOpen(false)}
        />
      )}
    </div>
  )
}
