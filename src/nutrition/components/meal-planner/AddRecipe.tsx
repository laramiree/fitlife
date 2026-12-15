import { useState } from 'react'
import type { Recipe } from '../../../food/types/catalog'
import type { Drink, Meal, PlannerDay, Slot } from '../../types/nutrition'
import Dialog from '../Dialog'

type Props = {
  portions?: number
  recipe?: Recipe
  drink?: Drink
  days: PlannerDay[]
  selected: number
  slots: Slot[]
  meals: Meal[]
  onSelect: (index: number) => void
  onAdd: (meal: Meal) => void
  onClose: () => void
}

function recipeMeal(recipe: Recipe, servings: number, slot: number): Meal {
  const title = recipe.title || recipe.name
  return {
    recipeId: recipe.id,
    name: title,
    title,
    slot,
    kcal: recipe.calories * servings,
    protein: recipe.protein * servings,
    carbs: recipe.carbs * servings,
    fats: recipe.fats * servings,
    prepMinutes: recipe.prepTime + recipe.cookTime,
    image: recipe.image,
    tags: [
      ...recipe.tags.split(',').map((tag) => tag.trim()),
      servings === 1 ? '1 serving' : servings + ' servings',
    ],
    ingredients: recipe.items.map((item) => ({
      name: item.label,
      amount: String((item.quantity * servings) / recipe.servings),
    })),
    method: recipe.steps.map((step) => step.text).join(' '),
  }
}

function drinkMeal(drink: Drink, slot: number): Meal {
  return {
    title: drink.name,
    name: drink.name,
    slot,
    kcal: drink.kcal,
    protein: drink.protein,
    carbs: drink.carbs,
    fats: drink.fats,
    prepMinutes: parseInt(drink.prepTime) || 0,
    image: drink.image,
    tags: ['Drink'],
    ingredients: drink.ingredients.map((name) => ({ name, amount: '' })),
    method: drink.method,
  }
}

export default function AddRecipe({
  recipe,
  portions = 1,
  drink,
  days,
  selected,
  slots,
  meals,
  onSelect,
  onClose,
  onAdd,
}: Props) {
  const initialSlot = slots.findIndex((slot) => slot.id === recipe?.mealType.toLowerCase())
  const [slot, setSlot] = useState(initialSlot < 0 ? 3 : initialSlot)
  const [servings, setServings] = useState(portions)
  if (!recipe && !drink) return null
  const meal = recipe ? recipeMeal(recipe, servings, slot) : drinkMeal(drink!, slot)
  const duplicate = meals.some(
    (item) => item.title === meal.title || (meal.recipeId && item.recipeId === meal.recipeId),
  )
  return (
    <Dialog title="Add to Meal Planner" onClose={onClose}>
      <h3 className="text-headline-sm">{meal.title}</h3>
      <label>
        Day
        <select
          className="block w-full rounded-2xl bg-surface-container-low p-3 mt-1"
          value={selected}
          onChange={(e) => onSelect(Number(e.target.value))}
        >
          {days.map((day, i) => (
            <option key={day.id} value={i}>
              {day.label} · {day.date}
            </option>
          ))}
        </select>
      </label>
      <label>
        Meal slot
        <select
          className="block w-full rounded-2xl bg-surface-container-low p-3 mt-1"
          value={slot}
          onChange={(e) => setSlot(Number(e.target.value))}
        >
          {slots.map((s, i) => (
            <option key={s.id} value={i}>
              {s.slot}
            </option>
          ))}
        </select>
      </label>
      {recipe && (
        <label>
          Servings
          <select
            className="block w-full rounded-2xl bg-surface-container-low p-3 mt-1"
            value={servings}
            onChange={(e) => setServings(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      )}
      <p className="text-primary font-semibold" aria-live="polite">
        {meal.kcal} kcal · {meal.protein}g P · {meal.carbs}g C · {meal.fats}g F
      </p>
      {duplicate ? (
        <>
          <p role="status">
            Already planned for this day. Pick another day or use Change Meal to replace or remove it.
          </p>
          <button className="bg-primary text-white py-3 rounded-full" onClick={onClose}>
            View day
          </button>
        </>
      ) : (
        <button onClick={() => onAdd(meal)} className="bg-primary text-white py-3 rounded-full">
          Add to day
        </button>
      )}
    </Dialog>
  )
}
