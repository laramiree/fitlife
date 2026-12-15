import { useState } from 'react'
import type { Recipe } from '../../types/home'
import Dialog from '../Dialog'
import salmon from '../../../nutrition/assets/meal-salmon-quinoa.jpg'
import berry from '../../assets/berry.png'
import chicken from '../../../nutrition/assets/meal-grilled-chicken-asparagus.jpg'
import Icon from '../../../components/ui/Icon'

import type { Favorites } from '../../../food/types/catalog'
import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'

const catalogIds: Record<string, string> = { '13': '4', '14': '10', '15': '5' }
export default function RecipeCard({
  recipe,
  saved: favorites,
  toggleSaved,
}: Favorites & { recipe: Recipe }) {
  const id = catalogIds[recipe.id]
  const saved = favorites.includes(id)
  const details = id ? paths.recipes + '/' + id : paths.recipes
  const [open, setOpen] = useState(false)
  const image = recipe.image === 'salmon' ? salmon : recipe.image === 'berry' ? berry : chicken
  return (
    <>
      <div className="group bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col">
        <div className="relative w-full h-56 overflow-hidden bg-surface-container">
          <Link to={details} aria-label={'View ' + recipe.name}>
            <img
              src={image}
              alt={recipe.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
          <span className="absolute top-4 left-4 pointer-events-none max-w-[70%] bg-inverse-surface/90 backdrop-blur-md text-inverse-on-surface text-label-md px-3 py-1 rounded-full">
            {recipe.tag}
          </span>
          <button
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-on-surface hover:text-primary flex items-center justify-center transition-colors shadow-xs"
            aria-label={'Bookmark ' + recipe.name}
            aria-pressed={saved}
            onClick={() => toggleSaved(id)}
          >
            <Icon
              name={saved ? 'bookmark' : 'bookmark_border'}
              className={saved ? 'text-lg! text-primary filled' : 'text-lg!'}
            />
          </button>
          <div className="absolute bottom-3 right-4 bg-inverse-surface/80 backdrop-blur-sm text-inverse-on-surface px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
            <Icon name="schedule" className="text-xs!" /> <span>{recipe.minutes} mins</span>
          </div>
        </div>
        <div className="p-space-lg flex flex-col flex-1 justify-between">
          <div>
            <h3 className="text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors mb-space-xs">
              <button className="text-left" onClick={() => setOpen(true)}>
                {recipe.name}
              </button>
            </h3>
            <p className="text-body-sm text-on-surface-variant line-clamp-2 mb-space-md">
              {recipe.description}
            </p>
          </div>
          <div className="pt-space-md border-t border-surface-container flex items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface text-label-md font-semibold">
                {recipe.calories}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-primary-container/15 text-primary text-label-md font-bold">
                {recipe.protein}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface-variant text-label-md">
                {recipe.extra}
              </span>
            </div>
          </div>
        </div>
      </div>
      {open && (
        <Dialog title={recipe.name} onClose={() => setOpen(false)}>
          <p>{recipe.description}</p>
          <h3 className="text-headline-sm">Ingredients</h3>
          <ul className="pl-5 list-disc">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          <p>{recipe.instructions}</p>
          <Link
            to={details}
            className="inline-flex rounded-full bg-primary text-white font-semibold px-5 py-3"
          >
            View Recipe
          </Link>
        </Dialog>
      )}
    </>
  )
}
