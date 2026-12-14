import { useState } from 'react'
import type { Meal, Planner } from '../../types/nutrition'
import Dialog from '../Dialog'
import NutritionImage from '../NutritionImage'

type Props = {
  plan: Planner
  current?: Meal
  onChoose: (meal: Meal) => void
  onClose: () => void
  onRemove: () => void
}

export default function MealPicker({ plan, current, onChoose, onClose, onRemove }: Props) {
  const [search, setSearch] = useState('')
  const [slot, setSlot] = useState(current?.slot ?? -1)
  const options = plan.meals.filter(
    (meal) =>
      (slot === -1 || meal.slot === slot) &&
      meal.name !== current?.name &&
      meal.title.toLowerCase().includes(search.trim().toLowerCase()),
  )
  return (
    <Dialog title={current ? 'Change Meal' : 'Add Meal'} onClose={onClose}>
      <input
        type="search"
        aria-label="Search meals"
        className="rounded-2xl p-3 bg-surface-container-low"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search meals"
      />
      <select
        className="rounded-2xl p-3 bg-surface-container-low"
        value={slot}
        aria-label="Meal slot"
        onChange={(e) => setSlot(Number(e.target.value))}
      >
        <option value="-1">All meals</option>
        {plan.slots.map((s, i) => (
          <option key={s.id} value={i}>
            {s.slot}
          </option>
        ))}
      </select>
      <div className="max-h-[44vh] overflow-auto">
        {options.map((meal) => (
          <button
            className="flex text-left items-center w-full gap-3 p-2 rounded-2xl hover:bg-surface-container-low"
            key={meal.name}
            onClick={() => onChoose(meal)}
          >
            <NutritionImage name={meal.image} alt="" className="size-14 shrink-0 object-cover rounded-xl" />
            <span className="text-label-lg">
              {meal.title}
              <span className="block text-secondary text-body-sm">
                {meal.kcal} kcal · {meal.protein}g protein
              </span>
            </span>
          </button>
        ))}
        {!options.length && <p>No other meals found in this category.</p>}
      </div>
      {current && (
        <button className="text-error" onClick={onRemove}>
          Remove meal
        </button>
      )}
    </Dialog>
  )
}
