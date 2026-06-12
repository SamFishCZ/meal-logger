export const DAY_TYPES = [
  {
    id: 'rest',
    label: 'Rest / Office',
    emoji: '🏢',
    kcal: 1657,
    p: 150,
    c: 165,
    f: 55,
  },
  {
    id: 'gym',
    label: 'Gym day',
    emoji: '💪',
    kcal: 1820,
    p: 150,
    c: 200,
    f: 55,
  },
  {
    id: 'short_ride',
    label: 'Short ride <2hr',
    emoji: '🚵',
    kcal: 2200,
    p: 155,
    c: 275,
    f: 60,
  },
  {
    id: 'long_ride',
    label: 'Long ride 3hr+',
    emoji: '🏔',
    kcal: 3100,
    p: 160,
    c: 400,
    f: 70,
  },
]

// Pre-computed quick meals
export const QUICK_MEALS = [
  {
    id: 'breakfast_a',
    name: 'Breakfast A',
    description: '50g cereal · 250ml protein milk · 125ml full fat milk · 4g sugar',
    kcal: 441,
    p: 28.7,
    c: 63.5,
    f: 8.0,
  },
  {
    id: 'breakfast_b',
    name: 'Breakfast B',
    description: '2 eggs (100g) · 2 slices bread (80g)',
    kcal: 367,
    p: 20.2,
    c: 40.2,
    f: 13.6,
  },
  {
    id: 'lunch_prep',
    name: 'Lunch prep',
    description: '200g chicken · 200g rice · 150g mixed veg · 15g olive oil',
    kcal: 813,
    p: 71.9,
    c: 71.0,
    f: 23.6,
  },
]

export function getDayType(id) {
  return DAY_TYPES.find(d => d.id === id) ?? DAY_TYPES[0]
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export function formatDate(iso) {
  const d = new Date(iso + 'T12:00:00')
  const today = todayISO()
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yISO = yesterday.toISOString().slice(0, 10)
  if (iso === today) return 'Today'
  if (iso === yISO) return 'Yesterday'
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export function shiftDate(iso, days) {
  const d = new Date(iso + 'T12:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}
