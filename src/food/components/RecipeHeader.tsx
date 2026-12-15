import Icon from '../../components/ui/Icon'
import type { Recipe } from '../types/catalog'

export default function RecipeHeader({
  recipe,
  portions,
  setPortions,
}: {
  recipe: Recipe
  portions: number
  setPortions: (value: number) => void
}) {
  const [first, ...rest] = (recipe.title || recipe.name).split(' ')
  const tags = recipe.tags.split(',').map((tag) => tag.trim())
  return (
    <div className="flex flex-col gap-space-lg">
      <div className="flex flex-wrap items-center gap-space-xs">
        <span className="bg-primary/10 text-primary text-label-md px-space-md py-space-xs rounded-full flex items-center gap-space-xs font-semibold">
          <Icon name="fitness_center" className="text-[14px]!" /> {tags[0]}
        </span>
        <span className="bg-surface-container text-secondary text-label-md px-space-md py-space-xs rounded-full font-semibold">
          {tags[1]}
        </span>
        <span className="bg-surface-container-high text-inverse-surface text-label-md px-space-md py-space-xs rounded-full flex items-center gap-space-xs font-semibold">
          <Icon name="verified" className="text-[14px]!" /> Chef Curated
        </span>
        {recipe.profile && (
          <span className="bg-tertiary-fixed text-on-tertiary-fixed text-label-md px-space-md py-space-xs rounded-full flex items-center gap-space-xs font-semibold">
            <Icon name="ecg_heart" className="text-[14px]!" /> Heart Healthy
          </span>
        )}
      </div>
      <div className="flex flex-col gap-space-sm max-w-4xl bg-inverse-surface p-space-lg rounded-xl shadow-md border border-secondary/20">
        <h1 className="text-[1.65rem] min-[370px]:text-[2rem] sm:text-display font-extrabold tracking-tight leading-tight text-white">
          {first} <span className="text-[#22C55E]">{rest.join(' ')}</span>
        </h1>
        <p className="text-body-lg text-slate-300 leading-relaxed">
          {recipe.intro || recipe.summary || recipe.description}
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-md pt-space-xs recipe-stats">
        <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-xs flex items-center gap-space-md">
          <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary flex-shrink-0">
            <Icon name="timer" className="text-[24px]!" />
          </div>
          <div>
            <div className="text-label-md text-secondary uppercase tracking-wider">Prep Time</div>
            <div className="text-headline-sm font-bold text-inverse-surface">{recipe.prepTime} mins</div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-xs flex items-center gap-space-md">
          <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary flex-shrink-0">
            <Icon name="skillet" className="text-[24px]!" />
          </div>
          <div>
            <div className="text-label-md text-secondary uppercase tracking-wider">Cook Time</div>
            <div className="text-headline-sm font-bold text-inverse-surface">
              {recipe.cookTime} mins
              <span className="text-secondary font-normal text-body-sm">
                ({recipe.prepTime + recipe.cookTime} total)
              </span>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-xs flex items-center gap-space-md">
          <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary flex-shrink-0">
            <Icon name="speed" className="text-[24px]!" />
          </div>
          <div>
            <div className="text-label-md text-secondary uppercase tracking-wider">Difficulty</div>
            <div className="text-headline-sm font-bold text-inverse-surface">{recipe.difficulty}</div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-xs flex items-center justify-between">
          <div className="flex items-center gap-space-md">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-primary flex-shrink-0">
              <Icon name="restaurant_menu" className="text-[24px]!" />
            </div>
            <div>
              <div className="text-label-md text-secondary uppercase tracking-wider">Portions</div>
              <div className="text-headline-sm font-bold text-inverse-surface">
                {portions} {portions === 1 ? 'Serving' : 'Servings'}
              </div>
            </div>
          </div>
          <div className="flex items-center bg-surface-container rounded-full p-1 gap-1">
            <button
              className="w-7 h-7 flex items-center justify-center rounded-full bg-surface-container-lowest text-inverse-surface hover:bg-surface-container-high transition-colors font-bold text-label-lg"
              aria-label="Decrease servings"
              type="button"
              disabled={portions === 1}
              onClick={() => setPortions(portions - 1)}
            >
              -
            </button>
            <button
              className="w-7 h-7 flex items-center justify-center rounded-full bg-surface-container-lowest text-inverse-surface hover:bg-surface-container-high transition-colors font-bold text-label-lg"
              aria-label="Increase servings"
              type="button"
              disabled={portions === 12}
              onClick={() => setPortions(portions + 1)}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
