import type { Day, PlannerSession } from './usePlannerSession'
import type { Macros, Meal, Planner } from '../types/nutrition'

function totals(entries: Day['entries']) {
  const result = { kcal: 0, protein: 0, carbs: 0, fats: 0 }
  for (const { meal } of entries) {
    result.kcal += meal.kcal
    result.protein += meal.protein
    result.carbs += meal.carbs
    result.fats += meal.fats
  }
  return result
}

function shortDate(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function usePlanner(plan: Planner, targets: Macros, session: PlannerSession) {
  const { rotation, setRotation, offset, setOffset, selected, setSelected, changes, setChanges } = session
  const monday = new Date()
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7) + offset * 7)
  const dates = plan.menu.map((_, index) => {
    const date = new Date(monday)
    date.setDate(monday.getDate() + index)
    return date
  })
  const range = shortDate(monday) + ' - ' + shortDate(dates[6]) + ', ' + dates[6].getFullYear()
  const week = plan.menu.map((names, index) => {
    const initial = names.map((name, i) => ({
      meal: plan.meals.find((meal) => meal.name === name)!,
      logged: offset === 0 && index === 0 && i < 2,
    }))
    return changes[offset * 7 + index] ?? { entries: initial, checked: [] }
  })
  const days = week.map(({ entries }, i) => ({
    id: dates[i].toDateString(),
    label: dates[i].toLocaleDateString('en-US', { weekday: 'long' }),
    date: shortDate(dates[i]),
    ...totals(entries),
    completed: entries.length > 0 && entries.every((entry) => entry.logged),
  }))
  const day = week[selected]
  function updateDay(next: Day) {
    setChanges({ ...changes, [offset * 7 + selected]: next })
  }
  function toggleLogged(index: number) {
    const entries = day.entries.map((entry, i) => (i === index ? { ...entry, logged: !entry.logged } : entry))
    updateDay({ ...day, entries })
  }
  function chooseMeal(meal: Meal, index: number) {
    const entries = [...day.entries]
    entries[index] = { meal, logged: false }
    entries.sort((a, b) => a.meal.slot - b.meal.slot)
    updateMeals(entries)
  }
  function updateMeals(entries: Day['entries']) {
    const checked = day.checked.filter((name) =>
      entries.some((entry) => entry.meal.ingredients.some((ingredient) => ingredient.name === name)),
    )
    updateDay({ checked, entries })
  }
  function removeMeal(index: number) {
    updateMeals(day.entries.filter((_, i) => i !== index))
  }
  function replaceWeek(menu: Meal[][]) {
    const next = { ...changes }
    menu.forEach((meals, i) => {
      next[offset * 7 + i] = { entries: meals.map((meal) => ({ meal, logged: false })), checked: [] }
    })
    setChanges(next)
  }
  function generatePlan() {
    const fractions = [0.25, 0.35, 0.3, 0.1]
    const choices = fractions.map((fraction, slot) => {
      const target = targets.kcal * fraction
      return plan.meals
        .filter((meal) => meal.slot === slot)
        .sort((a, b) => Math.abs(a.kcal - target) - Math.abs(b.kcal - target))
    })
    const menu = week.map((_, index) =>
      choices.map((options, slot) => {
        const pick = (index + slot + rotation) % Math.min(3, options.length)
        return options[pick]
      }),
    )
    setRotation(rotation + 1)
    replaceWeek(menu)
  }
  function clearWeek() {
    replaceWeek(week.map(() => []))
  }
  const rows = plan.slots
    .map((slot, i) => ({
      id: slot.id,
      slot: slot.label,
      colorClass: i === 1 ? 'bg-tertiary-container' : 'bg-primary',
      borderClass: i === 1 ? 'border-tertiary-container' : 'border-primary-container',
      meals: week.map((day) =>
        day.entries
          .filter((e) => e.meal.slot === i)
          .map((e) => e.meal.name)
          .join(', '),
      ),
    }))
    .filter((row, i) => i < 4 || row.meals.some(Boolean))
  return {
    range,
    days,
    selected,
    setSelected,
    day,
    rows,
    updateDay,
    chooseMeal,
    removeMeal,
    toggleLogged,
    clearWeek,
    generatePlan,
    previous: () => setOffset(offset - 1),
    next: () => setOffset(offset + 1),
  }
}
