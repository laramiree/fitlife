import Icon from '../../components/ui/Icon'
import { paths } from '../../components/layout/navigation'
import { images } from '../assets/images'
import { Link } from 'react-router-dom'
import type { Favorites, Recipe } from '../types/catalog'

export default function RecipeCard({ recipe, saved, toggleSaved }: Favorites & { recipe: Recipe }) {
  const tags = recipe.tags.split(',').map((tag) => tag.trim())
  return (
    <div className="group bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative h-56 w-full overflow-hidden bg-surface-container">
        <img
          data-photo={recipe.image}
          src={images[recipe.image]}
          alt={recipe.title || recipe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-space-sm left-space-sm flex gap-1 right-12 flex-wrap">
          <span className="px-space-sm py-1 rounded-full bg-primary-container text-white text-label-md shadow-xs">
            {tags[0]}
          </span>
          <span className="px-space-sm py-1 rounded-full bg-surface-container-low text-on-surface-variant text-label-md shadow-xs">
            {tags[1]}
          </span>
        </div>
        <button
          className="absolute top-space-sm right-space-sm w-9 h-9 rounded-full bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-secondary hover:text-on-surface transition-colors shadow-xs aria-pressed:text-error"
          aria-label="Bookmark Recipe"
          aria-pressed={saved.includes(recipe.id)}
          onClick={() => toggleSaved(recipe.id)}
        >
          <Icon name="bookmark" className="text-body-md! filled" />
        </button>
        <div className="absolute bottom-space-sm left-space-sm bg-inverse-surface/80 backdrop-blur-xs text-white px-space-sm py-1 rounded-full flex items-center gap-1 text-label-md">
          <Icon name="schedule" className="text-body-sm!" /> {recipe.activeTime ?? recipe.time} mins
          <span className="mx-1 opacity-50">•</span>
          <span>{recipe.difficulty}</span>
        </div>
      </div>
      <div className="p-space-md flex flex-col flex-1 justify-between gap-space-md">
        <div>
          <h3 className="text-headline-sm text-on-surface group-hover:text-primary transition-colors">
            {recipe.title || recipe.name}
          </h3>
          <p className="text-body-sm text-secondary mt-space-xs">{recipe.summary || recipe.description}</p>
        </div>
        <div className="flex flex-col gap-space-sm">
          <div className="grid grid-cols-4 gap-space-xs text-center py-space-xs bg-surface-container-low rounded-xl">
            <div>
              <span className="block text-label-md text-secondary">Cals</span>
              <span className="block text-label-lg text-on-surface">{recipe.calories}</span>
            </div>
            <div>
              <span className="block text-label-md text-secondary">Protein</span>
              <span className="block text-label-lg text-primary">{recipe.protein}g</span>
            </div>
            <div>
              <span className="block text-label-md text-secondary">Carbs</span>
              <span className="block text-label-lg text-on-surface">{recipe.carbs}g</span>
            </div>
            <div>
              <span className="block text-label-md text-secondary">Fats</span>
              <span className="block text-label-lg text-on-surface">{recipe.fats}g</span>
            </div>
          </div>
          <Link
            className="w-full py-space-sm rounded-full bg-primary-container hover:bg-primary-fixed-dim text-white text-label-lg flex items-center justify-center gap-space-xs transition-transform duration-200 hover:-translate-y-0.5 shadow-xs"
            to={paths.recipes + '/' + recipe.id}
          >
            View Recipe <Icon name="arrow_forward" className="text-body-md!" />
          </Link>
        </div>
      </div>
    </div>
  )
}
