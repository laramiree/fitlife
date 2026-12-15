import Icon from '../../components/ui/Icon'
import type { Recipe } from '../types/catalog'

export default function Instructions({
  recipe,
  completed,
  onComplete,
}: {
  recipe: Recipe
  completed: boolean
  onComplete: () => void
}) {
  return (
    <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg p-space-lg shadow-xs flex flex-col gap-space-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-space-sm">
          <Icon name="checklist" className="text-primary text-[24px]!" />
          <h2 className="text-headline-sm font-bold text-inverse-surface">Preparation Instructions</h2>
        </div>
        <span className="text-label-md text-secondary">{recipe.steps.length} Culinary Steps</span>
      </div>
      <div className="flex flex-col gap-space-lg">
        {recipe.steps.map((step, index) => (
          <div className="flex gap-space-md items-start" key={step.title}>
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-headline-sm font-bold flex-shrink-0">
              {index + 1}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-space-xs flex-wrap">
                <h3 className="text-headline-sm font-bold text-inverse-surface">{step.title}</h3>
                {step.time && (
                  <span className="text-label-md text-secondary bg-surface-container-low px-2 py-0.5 rounded-full">
                    {step.time}
                  </span>
                )}
              </div>
              <p className="text-body-md text-secondary leading-relaxed">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="pt-space-md flex flex-col sm:flex-row items-center justify-between gap-space-md bg-surface-container-low/50 p-space-md rounded-lg no-print">
        <div className="flex items-center gap-space-xs text-primary font-semibold text-label-lg">
          <Icon name="timer" className="text-[20px]!" />
          <span>All done in {recipe.prepTime + recipe.cookTime} minutes</span>
        </div>
        <button
          className="bg-primary text-on-primary text-label-lg px-space-lg py-space-sm rounded-full shadow-xs hover:brightness-110 active:scale-95 transition-all"
          type="button"
          aria-pressed={completed}
          onClick={onComplete}
        >
          {completed ? 'Recipe Completed ✓' : 'Mark Recipe Completed'}
        </button>
      </div>
    </div>
  )
}
