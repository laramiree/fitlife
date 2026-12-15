import { useState } from 'react'
import type { Recipe } from '../types/nutrition'
import useNutrition from '../hooks/useNutrition'
import PageStatus from '../components/PageStatus'
import RecipeModal from '../components/RecipeModal'
import DrinksHero from '../components/healthy-drinks/DrinksHero'
import FeaturedDrinkCard from '../components/healthy-drinks/FeaturedDrinkCard'
import DrinkSectionBlock from '../components/healthy-drinks/DrinkSectionBlock'
import DrinksCta from '../components/healthy-drinks/DrinksCta'
import Protocols from '../components/healthy-drinks/Protocols'
import RecipePack from '../components/healthy-drinks/RecipePack'

export default function HealthyDrinks() {
  const { data, status, retry } = useNutrition('healthyDrinks')
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [showPack, setShowPack] = useState(false)
  if (data?.type !== 'healthyDrinks') return <PageStatus status={status} retry={retry} />
  const { featured, sections, protocols, categories } = data
  const juices = sections.find((section) => section.id === 'juices')
  const recipes = [featured, ...sections.flatMap((section) => section.drinks)]
  const query = search.trim().toLowerCase()
  function matches(drink: Recipe) {
    return [drink.name, ...drink.ingredients].join(' ').toLowerCase().includes(query)
  }
  const spotlight = category === 'all' && matches(featured)
  const visible = sections
    .filter((s) => category === 'all' || category === s.id)
    .map((s) => ({ ...s, drinks: s.drinks.filter(matches) }))
    .filter((s) => s.drinks.length)
  return (
    <div className="flex flex-col w-full">
      <title>Healthy Drinks | FitLife</title>
      <DrinksHero
        categories={categories}
        activeCategoryId={category}
        onCategoryChange={setCategory}
        count={recipes.length}
        search={search}
        onSearch={setSearch}
      />
      {spotlight && (
        <section className="w-full max-w-[1280px] mx-auto px-gutter-sm min-[380px]:px-gutter-lg pb-margin-lg">
          <FeaturedDrinkCard
            drink={featured}
            onViewRecipe={() => setRecipe(featured)}
            onOrder={() => setShowPack(true)}
          />
        </section>
      )}
      <section className="w-full max-w-[1280px] mx-auto px-gutter-sm min-[380px]:px-gutter-lg pb-margin-lg flex flex-col gap-margin-lg">
        {visible.map((section) => (
          <DrinkSectionBlock key={section.id} section={section} onViewRecipe={setRecipe} />
        ))}
        {!spotlight && !visible.length && (
          <p role="status" className="text-center">
            No matching drinks. Try a different ingredient or category.
          </p>
        )}
      </section>
      <Protocols protocols={protocols} />
      <section className="w-full max-w-[1280px] mx-auto px-gutter-sm min-[380px]:px-gutter-lg pb-margin-lg">
        <DrinksCta />
      </section>
      {recipe && (
        <RecipeModal
          coldExtraction={recipe === featured || juices?.drinks.some((drink) => drink === recipe)}
          recipe={recipe}
          drink={recipes.find((item) => item.name === recipe.name)}
          onClose={() => setRecipe(null)}
        />
      )}
      {showPack && <RecipePack recipes={recipes} onClose={() => setShowPack(false)} />}
    </div>
  )
}
