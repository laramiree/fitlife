import { RecipesBanner } from '../components/FoodBanners'
import { useState } from 'react'
import useCatalog from '../hooks/useCatalog'
import FoodHero from '../components/FoodHero'
import PlateBalance from '../components/PlateBalance'
import FoodSwaps from '../components/FoodSwaps'
import FoodGroups from '../components/FoodGroups'
import CatalogStatus from '../components/CatalogStatus'

export default function HealthyFood() {
  const { foods, loading, error, retry } = useCatalog()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const search = query.trim().toLowerCase()
  const visible = foods.filter((food) => {
    const text = [
      food.name,
      food.description,
      food.tags,
      food.season,
      food.giLabel,
      food.category,
      food.benefit,
      ...food.nutrients,
      ...food.filters,
      food.filters.includes('omega-rich') ? 'Omega-3' : '',
    ]
      .join(' ')
      .toLowerCase()
    return (filter === 'all' || food.filters.includes(filter)) && text.includes(search)
  })

  return (
    <div className="food-page flex flex-col w-full">
      <title>Healthy Food | FitLife</title>
      <FoodHero query={query} onSearch={setQuery} filter={filter} onFilter={setFilter} />
      <PlateBalance />
      {visible.length ? (
        <FoodGroups foods={visible} />
      ) : (
        <CatalogStatus
          loading={loading}
          error={error}
          retry={retry}
          message={foods.length ? 'No foods match your search and filter.' : 'No foods available.'}
        />
      )}
      <FoodSwaps />
      <RecipesBanner />
    </div>
  )
}
