import type { Program, Recipe } from '../types/home'

const url = 'https://6b1c528e7373e3cd83ec9c78.mockapi.io/workouts'

export async function getHome() {
  const response = await fetch(url + '?type=home')
  if (response.status === 404) return { recipes: [], programs: [] }
  if (!response.ok) throw new Error('HTTP error ' + response.status)
  const items: (Recipe | Program)[] = await response.json()
  if (!Array.isArray(items)) throw new Error('Invalid home data')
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
