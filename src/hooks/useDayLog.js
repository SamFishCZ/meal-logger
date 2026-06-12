import { useState, useCallback } from 'react'
import { todayISO } from '../data/targets'

const STORAGE_KEY = 'meallog_v1'

function loadAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

function saveAll(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function useDayLog() {
  const [date, setDate] = useState(todayISO)
  const [allLogs, setAllLogs] = useState(loadAll)

  const dayLog = allLogs[date] ?? { dayType: 'rest', meals: [] }

  const persist = useCallback((date, log) => {
    setAllLogs(prev => {
      const next = { ...prev, [date]: log }
      saveAll(next)
      return next
    })
  }, [])

  function setDayType(id) {
    persist(date, { ...dayLog, dayType: id })
  }

  function addMeal(meal) {
    persist(date, { ...dayLog, meals: [...dayLog.meals, meal] })
  }

  function deleteMeal(mealId) {
    persist(date, {
      ...dayLog,
      meals: dayLog.meals.filter(m => m.id !== mealId),
    })
  }

  return {
    date,
    setDate,
    dayLog,
    setDayType,
    addMeal,
    deleteMeal,
  }
}
