import MacroProfile from './MacroProfile'
import Icon from '../../components/ui/Icon'
import { images } from '../assets/images'
import type { Recipe } from '../types/catalog'

export default function RecipeNutrition({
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
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <div className="lg:col-span-7 flex flex-col gap-space-md">
          <div className="relative w-full h-[420px] rounded-xl overflow-hidden shadow-md group">
            <img
              data-photo={recipe.image}
              src={images[recipe.image]}
              alt={recipe.title || recipe.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {profile && (
              <div className="absolute top-space-md right-space-md bg-inverse-surface/85 backdrop-blur-md text-surface-container-lowest px-space-md py-space-xs rounded-full flex items-center gap-space-xs shadow-md">
                <Icon name="workspace_premium" className="text-primary-container text-[18px]!" />
                <span className="text-label-md font-semibold tracking-wide">{profile.badge}</span>
              </div>
            )}
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-space-lg shadow-xs flex flex-col gap-space-md">
            <div className="flex items-center justify-between gap-2 max-sm:flex-col max-sm:items-start">
              <div className="flex items-center gap-space-xs">
                <Icon name="analytics" className="text-primary text-[22px]!" />
                <span className="text-headline-sm font-bold text-inverse-surface">
                  Macro Summary Per Serving
                </span>
              </div>
              {profile && (
                <span className="text-label-md text-secondary bg-surface-container px-space-sm py-1 rounded-full">
                  Validated by Registered Dietitian
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-space-md text-center py-space-xs">
              <div className="bg-surface-container-low rounded-lg p-2 sm:p-space-md">
                <div className="text-metric-val text-inverse-surface font-extrabold">{recipe.calories}</div>
                <div className="text-label-md text-secondary uppercase font-semibold mt-1">Calories</div>
                <div className="text-body-sm text-outline font-medium">kcal</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-2 sm:p-space-md">
                <div className="text-metric-val text-primary font-extrabold">{recipe.protein}g</div>
                <div className="text-label-md text-primary font-semibold mt-1">Protein</div>
                {profile && <div className="text-body-sm text-primary/80 font-medium">32% Daily Value</div>}
              </div>
              <div className="bg-surface-container-low rounded-lg p-2 sm:p-space-md">
                <div className="text-metric-val text-inverse-surface font-extrabold">{recipe.carbs}g</div>
                <div className="text-label-md text-secondary uppercase font-semibold mt-1">Net Carbs</div>
                {profile && <div className="text-body-sm text-outline font-medium">13% Daily Value</div>}
              </div>
              <div className="bg-surface-container-low rounded-lg p-2 sm:p-space-md">
                <div className="text-metric-val text-inverse-surface font-extrabold">{recipe.fats}g</div>
                <div className="text-label-md text-secondary uppercase font-semibold mt-1">Healthy Fats</div>
                {profile && <div className="text-body-sm text-outline font-medium">23% Daily Value</div>}
              </div>
            </div>
            {profile && (
              <div className="flex flex-wrap items-center justify-around gap-space-sm pt-space-xs text-secondary text-label-md bg-surface-container-low/60 rounded-2xl sm:rounded-full px-space-md py-space-sm">
                <span>
                  Fiber: <strong className="text-inverse-surface">{profile.fiber}g</strong>
                </span>
                <span className="hidden sm:inline text-outline-variant">•</span>
                <span>
                  Sodium: <strong className="text-inverse-surface">{profile.sodium}mg</strong>
                </span>
                <span className="hidden sm:inline text-outline-variant">•</span>
                <span>
                  Natural Sugars: <strong className="text-inverse-surface">{profile.sugar}g</strong>
                </span>
                <span className="hidden sm:inline text-outline-variant">•</span>
                <span>
                  Potassium: <strong className="text-inverse-surface">{profile.potassium}mg</strong>
                </span>
              </div>
            )}
          </div>
        </div>
        <MacroProfile recipe={recipe} logged={logged} total={total} onLog={onLog} />
      </div>
      <div className="bg-primary/10 rounded-lg p-space-lg shadow-xs flex flex-col md:flex-row items-center gap-space-lg">
        <div className="w-14 h-14 rounded-full bg-primary text-on-primary flex items-center justify-center flex-shrink-0 shadow-xs">
          <Icon name="lightbulb" className="text-[28px]!" />
        </div>
        <div className="flex flex-col gap-space-xs text-center md:text-left flex-grow">
          <div className="text-label-lg text-primary uppercase tracking-wider font-bold">
            Chef &amp; Dietitian Pro Tip
          </div>
          <p className="text-body-md text-inverse-surface leading-relaxed font-medium">{recipe.tip}</p>
        </div>
        {profile && (
          <div className="flex items-center gap-space-xs text-primary text-label-lg flex-shrink-0">
            <Icon name="thumb_up" className="text-[20px]!" />
            <span>98% User Success Rate</span>
          </div>
        )}
      </div>
    </>
  )
}
