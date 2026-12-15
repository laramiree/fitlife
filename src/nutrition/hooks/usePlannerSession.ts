import { useState } from 'react'
import type { Meal, Macros } from '../types/nutrition'
type Entry = { meal: Meal; logged: boolean }
export type Day = { entries: Entry[]; checked: string[] }

export default function usePlannerSession() {
  const [rotation, setRotation] = useState(0)
  const [offset, setOffset] = useState(0)
  const [selected, setSelected] = useState(0)
  const [changes, setChanges] = useState<Record<number, Day>>({})

  const [targets, setTargets] = useState<Macros | null>(null)
  const planned: string[] = []
  for (const day of Object.values(changes)) {
    for (const { meal } of day.entries) {
      if (meal.recipeId && !planned.includes(meal.recipeId)) planned.push(meal.recipeId)
    }
  }
  return {
    rotation,
    setRotation,
    offset,
    setOffset,
    selected,
    setSelected,
    changes,
    setChanges,
    targets,
    setTargets,
    planned,
  }
}
export type PlannerSession = ReturnType<typeof usePlannerSession>
