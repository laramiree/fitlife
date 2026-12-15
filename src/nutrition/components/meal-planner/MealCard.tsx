import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'
import NutritionImage from '../NutritionImage'
import type { Meal, Recipe, Slot } from '../../types/nutrition'
import Icon from '../../../components/ui/Icon'

type Props = {
  meal: Meal
  slot: Slot
  onChange: () => void
  onRecipe: (recipe: Recipe) => void
  logged: boolean
  onToggleLogged: () => void
}

const TAG_STYLES = [
  'bg-primary-container/15 text-on-primary-container',
  'bg-tertiary-container/20 text-on-tertiary-container',
  'bg-surface-container text-secondary',
]

function MealCard({ meal, slot, logged, onToggleLogged, onChange, onRecipe }: Props) {
  return (
    <div className="bg-surface-container-lowest rounded-lg p-space-md md:p-space-lg shadow-xs hover:shadow-md transition-shadow flex flex-col md:flex-row gap-space-md items-center">
      <div className="relative w-full md:w-48 h-40 md:h-44 flex-shrink-0 rounded-lg overflow-hidden bg-surface-container">
        <NutritionImage name={meal.image} alt={meal.name} className="w-full h-full object-cover" />
        <span className="absolute top-2 left-2 bg-inverse-surface/85 backdrop-blur-sm text-on-primary text-label-md px-2 py-1 rounded-full flex items-center gap-1">
          <Icon name="schedule" className="text-[14px]!" /> {slot.time}
        </span>
      </div>

      <div className="flex flex-col justify-between flex-grow w-full gap-space-sm">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center justify-between gap-space-xs">
            <span className="text-label-md text-primary font-semibold uppercase tracking-wider">
              {slot.slot}
            </span>
            <div className="flex items-center gap-1 text-secondary text-body-sm">
              <Icon name="timer" className="text-[16px]!" />
              <span>{meal.prepMinutes} mins prep</span>
            </div>
          </div>

          <h4 className="text-headline-sm text-on-surface font-bold">{meal.title}</h4>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {meal.tags.map((tag, index) => (
            <span
              key={tag}
              className={`text-label-md px-2.5 py-0.5 rounded-full ${TAG_STYLES[index === 1 && meal.slot % 2 === 0 ? 2 : index % TAG_STYLES.length]}`}
            >
              {tag}
            </span>
          ))}

          <span className="bg-surface-container-high text-on-surface text-label-md px-2.5 py-0.5 rounded-full font-semibold">
            {meal.kcal} kcal
          </span>
          <span className="bg-primary-fixed/30 text-on-primary-fixed-variant text-label-md px-2 py-0.5 rounded-full">
            {meal.protein}g P
          </span>
          <span className="bg-tertiary-container/20 text-on-tertiary-container text-label-md px-2 py-0.5 rounded-full">
            {meal.carbs}g C
          </span>
          <span className="bg-secondary-container text-on-secondary-container text-label-md px-2 py-0.5 rounded-full">
            {meal.fats}g F
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-space-xs pt-space-xs">
          <div className="flex flex-wrap items-center gap-space-xs">
            <button
              type="button"
              onClick={onChange}
              className="bg-surface-container text-on-surface text-label-lg rounded-full px-space-sm py-1.5 flex items-center gap-1 hover:bg-surface-container-high transition-colors"
            >
              <Icon name="swap_horiz" className="text-[16px]!" />
              <span>Change Meal</span>
            </button>
            {meal.recipeId ? (
              <Link
                to={paths.recipes + '/' + meal.recipeId}
                className="text-label-lg text-secondary px-space-sm py-1.5 rounded-full flex items-center gap-1 hover:text-primary"
              >
                <Icon name="menu_book" className="text-[16px]!" /> View Recipe
              </Link>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onRecipe({
                    ...meal,
                    name: meal.title,
                    prepTime: meal.prepMinutes + ' mins',
                    ingredients: meal.ingredients.map((i) => i.amount + ' ' + i.name),
                  })
                }
                className="bg-surface-container-lowest text-secondary text-label-lg rounded-full px-space-sm py-1.5 flex items-center gap-1 hover:text-on-surface transition-colors"
              >
                <Icon name="menu_book" className="text-[16px]!" />
                <span>View Recipe</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleLogged}
            className={`text-label-lg rounded-full px-space-md py-1.5 flex items-center gap-1 transition-all ${
              logged
                ? 'bg-primary-container/20 text-on-primary-container'
                : 'bg-inverse-surface text-on-primary hover:bg-primary'
            }`}
          >
            <Icon name={logged ? 'check' : 'radio_button_unchecked'} className="text-[16px]!" />
            <span>{logged ? 'Logged' : 'Mark Complete'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default MealCard
