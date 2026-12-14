import type { Nutrition } from '../types/nutrition'

const url = 'https://6b1c528e7373e3cd83ec9c78.mockapi.io/workouts'

export async function getNutrition(type: Nutrition['type']): Promise<Nutrition | null> {
  const response = await fetch(url + '?type=' + type)
  if (response.status === 404) return null
  if (!response.ok) throw new Error('HTTP error ' + response.status)
  const items: Nutrition[] = await response.json()
  if (!Array.isArray(items)) throw new Error('Invalid nutrition data')
  const item = items.find((row) => row.type === type)
  if (!item) return null

  if (item.type === 'mealPlanner') {
    if (!item.meals.length || !item.menu.length) return null
    if (
      !item.targets?.kcal ||
      item.menu.length !== 7 ||
      !Array.isArray(item.slots) ||
      ![0, 1, 2, 3].every((slot) => item.meals.some((meal) => meal.slot === slot)) ||
      !item.meals.every(
        (meal) =>
          item.slots[meal.slot] &&
          typeof meal.kcal === 'number' &&
          typeof meal.title === 'string' &&
          Array.isArray(meal.ingredients) &&
          Array.isArray(meal.tags),
      ) ||
      !item.menu.every((day) => day.every((name) => item.meals.some((meal) => meal.name === name)))
    ) {
      throw new Error('Incomplete meal plan')
    }
  }
  if (item.type === 'nutritionGuide') {
    if (![item.segments, item.pillars, item.photos, item.phases].every(Array.isArray))
      throw new Error('Incomplete guide')
    if (!item.segments.length || !item.pillars.length) return null
  }
  if (item.type === 'healthyDrinks') {
    if (!item.sections.length) return null
    if (
      !Array.isArray(item.categories) ||
      !Array.isArray(item.protocols) ||
      typeof item.featured.name !== 'string' ||
      !Array.isArray(item.featured.highlights) ||
      !Array.isArray(item.featured.ingredients) ||
      !item.sections.every((section) =>
        section.drinks.every((drink) => typeof drink.name === 'string' && Array.isArray(drink.ingredients)),
      )
    ) {
      throw new Error('Incomplete drinks')
    }
  }
  return item
}
