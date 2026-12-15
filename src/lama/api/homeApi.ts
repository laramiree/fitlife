import { getRows } from '../../api'
import type { Program, Recipe } from '../types/home'

export async function getHome() {
  const items: (Recipe | Program)[] = await getRows('workouts', 'home')
  const recipes = items.filter((item) => item.type === 'homeRecipe')
  const programs = items.filter((item) => item.type === 'homeProgram')
  for (const recipe of recipes) {
    if (
      !recipe.id ||
      !recipe.name ||
      !recipe.description ||
      !recipe.image ||
      !recipe.tag ||
      !recipe.minutes ||
      !recipe.calories ||
      !recipe.protein ||
      !recipe.extra ||
      !Array.isArray(recipe.ingredients) ||
      !recipe.instructions
    )
      throw new Error('Incomplete recipe')
  }
  for (const program of programs) {
    if (
      !program.id ||
      !program.name ||
      !program.description ||
      !program.tag ||
      !program.focus ||
      !program.frequency ||
      !program.equipment ||
      !program.weeks ||
      !Array.isArray(program.sessions) ||
      !program.sessions.length
    )
      throw new Error('Incomplete program')
  }
  return { recipes, programs }
}
