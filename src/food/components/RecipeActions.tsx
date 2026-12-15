import Icon from '../../components/ui/Icon'
import { paths } from '../../components/layout/navigation'
import { Link, useNavigate } from 'react-router-dom'
import type { Recipe, ActivityProps } from '../types/catalog'

export default function RecipeActions({
  recipe,
  portions,
  recipes,
  saved,
  toggleSaved,
  activity,
}: {
  recipe: Recipe
  portions: number
  recipes: Recipe[]
  saved: boolean
  toggleSaved: (id: string) => void
} & {
  activity: ActivityProps['activity']
}) {
  const navigate = useNavigate()
  const planned = activity.planned.includes(recipe.id)
  const plan = recipes
    .filter((item) => activity.planned.includes(item.id))
    .map((item) => item.title || item.name)
  return (
    <>
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div className="flex flex-wrap items-center gap-space-sm text-secondary min-w-0">
          <Link
            className="inline-flex items-center gap-space-xs text-label-lg text-primary hover:text-primary-container transition-colors py-space-xs pr-space-sm"
            to={paths.recipes}
          >
            <Icon name="arrow_back" className="text-[18px]!" /> Back to Recipes
          </Link>
          <span className="text-outline-variant">/</span>
          <nav
            className="flex items-center gap-space-xs text-label-md text-secondary min-w-0 max-w-full"
            aria-label="Breadcrumb"
          >
            <Link className="shrink-0 hover:text-inverse-surface transition-colors" to={paths.home}>
              Home
            </Link>
            <span>/</span>
            <Link className="shrink-0 hover:text-inverse-surface transition-colors" to={paths.recipes}>
              Recipes
            </Link>
            <span>/</span>
            <span className="text-inverse-surface font-semibold truncate max-w-[200px] sm:max-w-xs">
              {recipe.title || recipe.name}
            </span>
          </nav>
        </div>
        <div className="flex items-center gap-space-xs shrink-0">
          <button
            className="group flex items-center gap-space-xs bg-surface-container-lowest hover:bg-surface-container-low text-inverse-surface text-label-lg px-space-md py-space-sm rounded-full shadow-xs transition-all active:scale-95"
            type="button"
            aria-label={saved ? 'Saved in Favorites' : 'Save to Favorites'}
            aria-pressed={saved}
            onClick={() => toggleSaved(recipe.id)}
          >
            <Icon
              name="favorite"
              className={
                saved
                  ? 'text-[20px]! filled text-error'
                  : 'text-[20px]! text-secondary group-hover:text-error'
              }
            />
            <span className="hidden sm:inline">{saved ? 'Saved in Favorites' : 'Save to Favorites'}</span>
          </button>
          <button
            className="group flex items-center gap-space-xs bg-surface-container-lowest hover:bg-surface-container-low text-inverse-surface text-label-lg px-space-md py-space-sm rounded-full shadow-xs transition-all active:scale-95 aria-pressed:bg-primary/15"
            type="button"
            aria-label={planned ? 'Manage in Meal Planner' : 'Add to Meal Planner'}
            aria-pressed={planned}
            onClick={() => navigate(paths.planner, { state: { recipe, portions } })}
          >
            <Icon name="calendar_today" className="text-[20px]! text-primary" />
            <span className="hidden sm:inline">
              {planned ? 'Added to Meal Planner' : 'Add to Meal Planner'}
            </span>
          </button>
          <button
            className="flex p-space-sm bg-surface-container-lowest hover:bg-surface-container-low text-inverse-surface rounded-full shadow-xs transition-all active:scale-95"
            title="Print Recipe"
            type="button"
            aria-label="Print Recipe"
            onClick={() => window.print()}
          >
            <Icon name="print" className="text-[20px]! block" />
          </button>
        </div>
      </div>
      {planned && (
        <div className="no-print text-body-sm text-primary" role="status">
          Meal plan for this session: {plan.join(', ')}.{' '}
          <Link className="underline" to={paths.planner}>
            Open Meal Planner
          </Link>
        </div>
      )}
    </>
  )
}
