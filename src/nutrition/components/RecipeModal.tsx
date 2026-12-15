import { Link } from 'react-router-dom'
import { paths } from '../../components/layout/navigation'
import type { Drink, Recipe } from '../types/nutrition'
import Dialog from './Dialog'
import Icon from '../../components/ui/Icon'

type Props = { drink?: Drink; recipe: Recipe; coldExtraction?: boolean; onClose: () => void }
export default function RecipeModal({ drink, recipe, coldExtraction, onClose }: Props) {
  return (
    <Dialog
      title={recipe.name}
      onClose={onClose}
      heading={
        <span className="text-primary text-label-lg uppercase tracking-wider flex items-center gap-1">
          <Icon name="menu_book" className="text-[16px]!" />
          FitLife Recipe Card
        </span>
      }
    >
      <div className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs border-y border-outline-variant/30 py-space-xs text-body-sm text-secondary">
        <span className="flex items-center gap-1">
          <Icon name="timer" className="text-primary text-[16px]!" />
          {recipe.prepTime}
        </span>
        <span className="flex items-center gap-1">
          <Icon name="local_fire_department" className="text-primary text-[16px]!" />
          {recipe.kcal} kcal
        </span>
        {coldExtraction && (
          <span className="flex items-center gap-1">
            <Icon name="verified" className="text-primary text-[16px]!" />
            Cold Extraction
          </span>
        )}
        <span>
          {recipe.protein}g P · {recipe.carbs}g C · {recipe.fats}g F
        </span>
      </div>
      <div className="flex flex-col gap-space-xs">
        <h3 className="text-label-lg uppercase tracking-wide">Key Ingredients</h3>
        <ul className="list-disc list-inside space-y-1 text-body-sm text-on-surface-variant bg-surface-container p-space-sm">
          {recipe.ingredients.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-space-xs">
        <h3 className="text-label-lg uppercase tracking-wide">Step-by-Step Method</h3>
        <p className="text-body-sm text-secondary leading-relaxed bg-surface-container-low p-space-sm">
          {recipe.method}
        </p>
      </div>
      {drink && (
        <Link className="text-center text-primary font-bold underline" to={paths.planner} state={{ drink }}>
          Add to Meal Planner
        </Link>
      )}
      <button
        onClick={onClose}
        className="w-full bg-primary-container text-on-primary text-label-lg rounded-full py-space-sm hover:brightness-110 active:scale-95 transition-all"
      >
        Got It, Let's Prepare!
      </button>
    </Dialog>
  )
}
