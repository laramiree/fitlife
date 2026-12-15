import { getRows } from '../../api'
import type { Food, Recipe } from '../types/catalog'

export async function getCatalog(): Promise<(Food | Recipe)[]> {
  const rows: (Food | Recipe)[] = await getRows('recipes')
  return rows
    .filter((item) => item.type === 'food' || item.type === 'recipe')
    .map((item) => {
      if (item.type === 'food') return item
      return {
        ...item,
        mealType: item.mealType === 'Snacks & Desserts' ? 'Snacks & Smoothies' : item.mealType,
        tags: item.tags.replace('high protein', 'High Protein'),
      }
    })
}
