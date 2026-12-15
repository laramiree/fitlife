import Icon from '../../components/ui/Icon'
import type { Favorites, Recipe } from '../types/catalog'
import RecipeCard from './RecipeCard'
const groups = [
  {
    meal: 'Breakfast',
    icon: 'wb_twilight',
    label: 'Morning Fuel',
    heading: 'Energizing Breakfasts',
    color: 'flex items-center gap-space-xs text-primary text-label-md uppercase tracking-wider',
  },
  {
    meal: 'Lunch',
    icon: 'light_mode',
    label: 'Midday Vitality',
    heading: 'Power Lunches',
    color: 'flex items-center gap-space-xs text-tertiary text-label-md uppercase tracking-wider',
  },
  {
    meal: 'Dinner',
    icon: 'dinner_dining',
    label: 'Evening Restoration',
    heading: 'Nutritious Dinners',
    color: 'flex items-center gap-space-xs text-primary text-label-md uppercase tracking-wider',
  },
  {
    meal: 'Snacks & Smoothies',
    icon: 'bolt',
    label: 'Rapid Recovery',
    heading: 'Guilt-Free Snacks & Smoothies',
    color: 'flex items-center gap-space-xs text-tertiary-container text-label-md uppercase tracking-wider',
  },
]
export default function RecipeGroups({ recipes, saved, toggleSaved }: Favorites & { recipes: Recipe[] }) {
  return (
    <div className="max-w-7xl mx-auto w-full px-gutter-lg py-space-xl flex flex-col gap-space-xl">
      {groups.map((group) => {
        const items = recipes.filter((recipe) => recipe.mealType === group.meal)
        if (!items.length) return null
        return (
          <section className="flex flex-col gap-space-md" key={group.meal}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-xs">
              <div>
                <div className={group.color}>
                  <Icon className="text-body-sm!" name={group.icon} />
                  {group.label}
                </div>
                <h2 className="text-headline-md text-on-surface tracking-tight">{group.heading}</h2>
              </div>
              <span className="text-label-md text-secondary">
                {items.length} Curated {items.length === 1 ? 'Recipe' : 'Recipes'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {items.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} saved={saved} toggleSaved={toggleSaved} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
