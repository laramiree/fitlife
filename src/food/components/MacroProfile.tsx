import Icon from '../../components/ui/Icon'
import type { Recipe } from '../types/catalog'

export default function MacroProfile({
  recipe,
  logged,
  total,
  onLog,
}: {
  recipe: Recipe
  logged: boolean
  total: number
  onLog: () => void
}) {
  const profile = recipe.profile
  const energy = recipe.protein * 4 + recipe.carbs * 4 + recipe.fats * 9
  const protein = profile?.ratios[0] ?? Math.round((recipe.protein * 400) / energy)
  const carbs = profile?.ratios[1] ?? Math.round((recipe.carbs * 400) / energy)
  const fats = 100 - protein - carbs
  const bars = [
    { label: 'Protein', grams: recipe.protein, percent: protein, color: 'text-primary-container' },
    {
      label: profile ? 'Complex Carbohydrates' : 'Carbohydrates',
      grams: recipe.carbs,
      percent: carbs,
      color: 'text-tertiary-container',
    },
    {
      label: profile ? 'Monounsaturated Fats' : 'Fats',
      grams: recipe.fats,
      percent: fats,
      color: 'text-secondary',
    },
  ]

  return (
    <div className="lg:col-span-5 flex flex-col gap-space-md">
      <div className="bg-surface-container-lowest rounded-lg p-space-lg shadow-xs flex flex-col gap-space-lg">
        <div className="flex items-center gap-space-md">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
            <Icon name="vital_signs" className="text-[26px]!" />
          </div>
          <div>
            <h2 className="text-headline-sm font-bold text-inverse-surface">
              {profile ? 'Dietitian Macro Profile' : 'Macro Profile'}
            </h2>
            <p className="text-body-sm text-secondary">
              {profile ? 'Target Fuel Ratio' : 'Macro Split'}: {protein}P / {carbs}C / {fats}F
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center py-space-sm">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="w-full h-full -rotate-90"
              fill="none"
              stroke="currentColor"
              strokeWidth="12"
            >
              <circle className="text-surface-container" cx="50" cy="50" r="40" />
              <circle
                className="text-primary-container"
                cx="50"
                cy="50"
                r="40"
                strokeDasharray="251.2"
                strokeDashoffset="130"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-metric-val font-extrabold text-inverse-surface">{recipe.calories}</span>
              <span className="text-label-md uppercase font-semibold text-secondary">Total kcal</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-space-md">
          {bars.map((bar) => (
            <div className="flex flex-col gap-1" key={bar.label}>
              <div className="flex justify-between gap-2 text-label-md">
                <span className="font-semibold text-inverse-surface flex items-center gap-1">
                  <span className={'w-2.5 h-2.5 shrink-0 rounded-full bg-current ' + bar.color} />
                  {bar.label} ({bar.grams}g)
                </span>
                <span className="text-secondary font-bold">{bar.percent}% of Calories</span>
              </div>
              <div className="w-full bg-surface-container rounded-full h-2.5 overflow-hidden">
                <div
                  className={'bg-current h-full rounded-full ' + bar.color}
                  style={{ width: bar.percent + '%' }}
                />
              </div>
            </div>
          ))}
        </div>
        {profile && (
          <div className="bg-surface-container-low rounded-lg p-space-md flex items-start gap-space-md">
            <Icon name="verified_user" className="text-primary text-[24px]! flex-shrink-0 mt-0.5" />
            <p className="text-body-sm text-inverse-surface leading-relaxed">
              <strong>Clinical Commentary:</strong> {profile.note}
            </p>
          </div>
        )}
        <button
          className="w-full py-space-sm bg-inverse-surface hover:bg-on-surface text-surface-container-lowest text-label-lg rounded-full transition-all flex items-center justify-center gap-space-xs"
          type="button"
          aria-pressed={logged}
          onClick={onLog}
        >
          <Icon name="sync_alt" className="text-[18px]!" />
          {logged ? 'Logged ✓ · ' + total + ' kcal today' : 'Log Recipe to My Daily Tracker'}
        </button>
      </div>
    </div>
  )
}
