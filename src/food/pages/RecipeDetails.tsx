import { paths } from '../../components/layout/navigation'
import useCatalog from '../hooks/useCatalog'
import { Link, useParams } from 'react-router-dom'
import type { Favorites, ActivityProps } from '../types/catalog'
import CatalogStatus from '../components/CatalogStatus'
import RecipeView from '../components/RecipeView'

export default function RecipeDetails(props: Favorites & ActivityProps) {
  const { id } = useParams()
  const { recipes, error, loading, retry } = useCatalog()
  const recipe = recipes.find((item) => item.id === id)
  if (!recipe)
    return (
      <div className="text-center p-8">
        <CatalogStatus loading={loading} error={error} retry={retry} message="Recipe not found." />
        <Link to={paths.recipes} className="text-primary underline">
          Back to Recipes
        </Link>
      </div>
    )

  return <RecipeView key={recipe.id} recipe={recipe} recipes={recipes} {...props} />
}
