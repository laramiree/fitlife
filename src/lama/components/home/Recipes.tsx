import type { Recipe } from '../../types/home'
import RecipeCard from './RecipeCard'
import PageStatus from '../PageStatus'
import Icon from '../../../components/ui/Icon'
import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'

import type { Favorites } from '../../../food/types/catalog'
export default function Recipes({
  recipes,
  status,
  saved,
  toggleSaved,
}: Favorites & { recipes: Recipe[]; status: string }) {
  return (
    <section className="w-full bg-surface-container-low py-space-xl" id="recipes">
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
          <div>
            <span className="block text-label-lg text-primary font-bold uppercase tracking-wider">
              NUTRITION &amp; VITALITY
            </span>
            <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-on-surface font-bold tracking-tight mt-space-xs">
              Nutritious &amp; Delicious Recipes
            </h2>
            <p className="text-body-md text-on-surface-variant mt-1">
              Fuel your body with dietitian-approved meals cooked in 25 minutes or less.
            </p>
          </div>
          <Link
            to={paths.recipes}
            className="inline-flex items-center gap-1 text-label-lg text-primary hover:text-primary-container font-bold transition-colors shrink-0"
          >
            <span>Explore All 500+ Recipes</span>
            <Icon name="arrow_forward" className="text-base!" />
          </Link>
        </div>
        <PageStatus status={status} count={recipes.length} label="recipes" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
          {recipes.map((item) => (
            <RecipeCard key={item.id} recipe={item} saved={saved} toggleSaved={toggleSaved} />
          ))}
        </div>
        <div className="flex justify-center mt-space-xl">
          <Link
            to={paths.recipes}
            className="inline-flex items-center gap-space-xs px-margin-lg py-3 rounded-full border-2 border-primary-container text-primary text-label-lg hover:bg-primary-container hover:text-on-primary-container transition-all shadow-xs"
          >
            <Icon name="menu_book" className="text-base!" />
            <span>Explore Recipes</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
