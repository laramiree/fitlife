import type { Food, Recipe } from '../types/catalog'
const url = 'https://6b1c528e7373e3cd83ec9c78.mockapi.io/recipes'

export async function getCatalog(): Promise<(Food | Recipe)[]> {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Could not load the food catalog.')
  const rows = await response.json()
  if (!Array.isArray(rows)) throw new Error('Unexpected catalog format.')
  return rows.map((item: Food | Recipe) => {
    if (item.type === 'food') return item
    return {
      ...item,
      mealType: item.mealType === 'Snacks & Desserts' ? 'Snacks & Smoothies' : item.mealType,
      tags: item.tags.replace('high protein', 'High Protein'),
    }
  })
}
