// All macros per 100g (or 100ml for liquids)
export const FOOD_DB = {
  proteins: [
    { id: 'chicken_breast',  name: 'Chicken breast',          hint: null,              kcal: 165, p: 31.0, c: 0.0, f: 3.6 },
    { id: 'beef_steak',      name: 'Beef steak',              hint: null,              kcal: 250, p: 26.0, c: 0.0, f: 17.0 },
    { id: 'beef_mince',      name: 'Beef mince',              hint: null,              kcal: 215, p: 26.0, c: 0.0, f: 12.0 },
    { id: 'chicken_thigh',   name: 'Air-fried chicken thigh', hint: 'with skin',       kcal: 220, p: 25.0, c: 0.0, f: 13.0 },
    { id: 'eggs',            name: 'Eggs',                    hint: '1 egg ≈ 50g',     kcal: 155, p: 13.0, c: 1.0, f: 11.0 },
    { id: 'tuna',            name: 'Tuna (canned, water)',    hint: null,              kcal: 116, p: 26.0, c: 0.0, f: 0.5 },
    { id: 'skyr',            name: 'Skyr',                    hint: null,              kcal:  65, p: 11.0, c: 4.0, f: 0.2 },
    { id: 'greek_yogurt',    name: 'Greek yogurt',            hint: 'full fat',        kcal:  97, p:  9.0, c: 3.6, f: 5.0 },
    { id: 'protein_powder',  name: 'Protein powder',          hint: '1 scoop ≈ 30g',  kcal: 380, p: 80.0, c: 5.0, f: 5.0 },
  ],
  carbs: [
    { id: 'white_rice',      name: 'White rice (cooked)',     hint: null,              kcal: 130, p: 2.7, c: 28.0, f: 0.3 },
    { id: 'bread',           name: 'Bread',                   hint: 'white/wholemeal', kcal: 265, p: 9.0, c: 49.0, f: 3.2 },
    { id: 'oats',            name: 'Oats / cereal',           hint: null,              kcal: 389, p: 17.0, c: 66.0, f: 7.0 },
    { id: 'sweet_potato',    name: 'Sweet potato (cooked)',   hint: null,              kcal:  86, p: 1.6, c: 20.0, f: 0.1 },
  ],
  fats: [
    { id: 'olive_oil',       name: 'Olive oil',               hint: null,              kcal: 884, p: 0.0, c: 0.0, f: 100.0 },
    { id: 'sunflower_oil',   name: 'Sunflower oil',           hint: null,              kcal: 884, p: 0.0, c: 0.0, f: 100.0 },
    { id: 'butter',          name: 'Butter',                  hint: null,              kcal: 717, p: 0.9, c: 0.1, f: 81.0 },
    { id: 'full_fat_milk',   name: 'Full fat milk',           hint: 'per ml',          kcal:  61, p: 3.2, c: 4.8, f: 3.3 },
  ],
  veg: [
    { id: 'mixed_veg',       name: 'Mixed veg',               hint: 'broccoli/carrot/onion/peas', kcal: 60, p: 3.0, c: 10.0, f: 0.5 },
    { id: 'spinach',         name: 'Spinach',                 hint: null,              kcal:  23, p: 2.9, c: 3.6, f: 0.4 },
    { id: 'tomato',          name: 'Tomato',                  hint: null,              kcal:  18, p: 0.9, c: 3.9, f: 0.2 },
  ],
}

export const CATEGORY_META = {
  proteins: { label: 'Protein',       emoji: '🥩', color: 'blue'   },
  carbs:    { label: 'Carbs',         emoji: '🍚', color: 'amber'  },
  fats:     { label: 'Fats',          emoji: '🫒', color: 'yellow' },
  veg:      { label: 'Vegetables',    emoji: '🥦', color: 'green'  },
}

export function calcMacros(food, grams) {
  const ratio = grams / 100
  return {
    kcal: Math.round(food.kcal * ratio * 10) / 10,
    p:    Math.round(food.p    * ratio * 10) / 10,
    c:    Math.round(food.c    * ratio * 10) / 10,
    f:    Math.round(food.f    * ratio * 10) / 10,
  }
}

export function sumMacros(items) {
  return items.reduce(
    (acc, item) => ({
      kcal: Math.round((acc.kcal + item.kcal) * 10) / 10,
      p:    Math.round((acc.p    + item.p)    * 10) / 10,
      c:    Math.round((acc.c    + item.c)    * 10) / 10,
      f:    Math.round((acc.f    + item.f)    * 10) / 10,
    }),
    { kcal: 0, p: 0, c: 0, f: 0 }
  )
}

export function findFood(id) {
  for (const foods of Object.values(FOOD_DB)) {
    const found = foods.find(f => f.id === id)
    if (found) return found
  }
  return null
}
