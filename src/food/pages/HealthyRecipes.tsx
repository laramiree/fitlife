import { PlannerBanner } from '../components/FoodBanners'
import { useState } from 'react'
import useCatalog from '../hooks/useCatalog'
import type { Favorites } from '../types/catalog'
import RecipeHero from '../components/RecipeHero'
import RecipeGroups from '../components/RecipeGroups'
import CatalogStatus from '../components/CatalogStatus'

export default function HealthyRecipes({ saved, toggleSaved }: Favorites) {
  const { recipes, loading, error, retry } = useCatalog()
  const [query, setQuery] = useState('')
  const [meal, setMeal] = useState('All Recipes')
  const [filters, setFilters] = useState<string[]>([])
  function toggle(value: string) {
    setFilters(filters.includes(value) ? filters.filter((item) => item !== value) : [...filters, value])
  }
  const search = query.trim().toLowerCase()
  const visible = recipes.filter((recipe) => {
    if (meal !== 'All Recipes' && recipe.mealType !== meal) return false
    const text = [
      recipe.title,
      recipe.name,
      recipe.summary,
      recipe.description,
      recipe.tags,
      ...recipe.items.map((item) => item.label),
    ]
      .join(' ')
      .toLowerCase()
    if (!text.includes(search)) return false
    const tags = recipe.tags.toLowerCase()
    return filters.every((filter) => {
      if (filter === 'Under 20 Mins') return (recipe.activeTime ?? recipe.time) < 20
      if (filter === 'Plant-Based' && tags.includes('vegan')) return true
      return tags.includes(filter.toLowerCase())
    })
  })

  return (
    <div className="food-page flex flex-col w-full">
      <title>Healthy Recipes | FitLife</title>
      <RecipeHero
        query={query}
        onSearch={setQuery}
        meal={meal}
        onMeal={setMeal}
        filters={filters}
        toggle={toggle}
      />
      {visible.length ? (
        <RecipeGroups recipes={visible} saved={saved} toggleSaved={toggleSaved} />
      ) : (
        <CatalogStatus
          loading={loading}
          error={error}
          retry={retry}
          message={recipes.length ? 'No recipes match your search and filters.' : 'No recipes available.'}
        />
      )}
      <PlannerBanner />
    </div>
  )
}
