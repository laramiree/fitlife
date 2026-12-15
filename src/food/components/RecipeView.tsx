import { useState } from 'react'
import type { Favorites, Recipe, ActivityProps } from '../types/catalog'
import RecipeHeader from './RecipeHeader'
import RecipeNutrition from './RecipeNutrition'
import Ingredients from './Ingredients'
import Instructions from './Instructions'
import RelatedRecipes from './RelatedRecipes'
import RecipeActions from './RecipeActions'

export default function RecipeView({
  recipe,
  recipes,
  saved,
  toggleSaved,
  activity,
  toggle,
}: Favorites & ActivityProps & { recipe: Recipe; recipes: Recipe[] }) {
  const [portions, setPortions] = useState(recipe.servings)
  const total = recipes
    .filter((item) => activity.logged.includes(item.id))
    .reduce((sum, item) => sum + item.calories, 0)

  return (
    <div className="food-page w-full max-w-[1280px] mx-auto px-gutter-lg py-margin-lg flex flex-col gap-space-xl">
      <title>{(recipe.title || recipe.name) + ' | FitLife'}</title>
      <RecipeActions
        recipe={recipe}
        portions={portions}
        recipes={recipes}
        saved={saved.includes(recipe.id)}
        toggleSaved={toggleSaved}
        activity={activity}
      />
      <RecipeHeader recipe={recipe} portions={portions} setPortions={setPortions} />
      <RecipeNutrition
        recipe={recipe}
        logged={activity.logged.includes(recipe.id)}
        total={total}
        onLog={() => toggle('logged', recipe.id)}
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <Ingredients recipe={recipe} portions={portions} />
        <Instructions
          recipe={recipe}
          completed={activity.completed.includes(recipe.id)}
          onComplete={() => toggle('completed', recipe.id)}
        />
      </div>
      <RelatedRecipes recipe={recipe} recipes={recipes} />
    </div>
  )
}
