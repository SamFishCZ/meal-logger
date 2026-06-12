import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DAY_TYPES, formatDate, shiftDate, todayISO } from '../data/targets'

export default function DayHeader({ date, dayType, onDateChange, onDayTypeChange }) {
  const isToday = date === todayISO()

  return (
    <div className="bg-gray-900 border-b border-gray-800 px-4 pt-safe">
      {/* Date navigation */}
      <div className="flex items-center justify-between py-3">
        <button
          onClick={() => onDateChange(shiftDate(date, -1))}
          className="p-2 rounded-full active:bg-gray-700 text-gray-400"
          aria-label="Previous day"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="text-center">
          <div className="font-semibold text-white">{formatDate(date)}</div>
          {!isToday && (
            <button
              onClick={() => onDateChange(todayISO())}
              className="text-xs text-emerald-400 mt-0.5"
            >
              Back to today
            </button>
          )}
        </div>
        <button
          onClick={() => onDateChange(shiftDate(date, 1))}
          disabled={isToday}
          className={`p-2 rounded-full active:bg-gray-700 ${isToday ? 'text-gray-700' : 'text-gray-400'}`}
          aria-label="Next day"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Day type selector */}
      <div className="flex gap-2 pb-3 overflow-x-auto scrollbar-hide -mx-1 px-1">
        {DAY_TYPES.map(dt => (
          <button
            key={dt.id}
            onClick={() => onDayTypeChange(dt.id)}
            className={`flex-none flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors
              ${dayType === dt.id
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                : 'bg-gray-800 text-gray-400 active:bg-gray-700'
              }`}
          >
            <span>{dt.emoji}</span>
            <span className="whitespace-nowrap">{dt.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
