import Icon from '../../components/ui/Icon'
import { paths } from '../../components/layout/navigation'
import { images } from '../assets/images'
import { Link } from 'react-router-dom'
import type { Recipe } from '../types/catalog'
import berry from '../assets/berry-bowl.png'
export default function RelatedRecipes({ recipes, recipe }: { recipes: Recipe[]; recipe: Recipe }) {
  const candidates = recipes.filter(
    (item) => item.id !== recipe.id && item.tags.toLowerCase().includes('high protein'),
  )
  const related: Recipe[] = []
  for (const meal of ['Lunch', 'Dinner', 'Snacks', 'Breakfast']) {
    const option = candidates.find((item) => item.mealType.startsWith(meal))
    if (option) related.push(option)
    if (related.length === 3) break
  }
  if (!related.length) return null

  return (
    <div className="flex flex-col gap-space-lg pt-space-md no-print">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-headline-lg font-bold text-inverse-surface tracking-tight">
            You Might Also Like
          </h2>
          <p className="text-body-md text-secondary">
            Curated high-protein recipes aligned with your dietary targets
          </p>
        </div>
        <Link
          className="hidden sm:inline-flex items-center gap-space-xs text-label-lg text-primary hover:text-primary-container transition-colors"
          to={paths.recipes}
        >
          Explore All Recipes <Icon name="arrow_forward" className="text-[18px]!" />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {related.map((item) => (
          <div
            className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
            key={item.id}
          >
            <div className="relative w-full h-48 overflow-hidden">
              <img
                data-photo={item.image}
                src={item.image === '/image/berry.jpg' ? berry : images[item.image]}
                alt={item.title || item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-space-sm right-space-sm bg-inverse-surface/80 backdrop-blur-xs text-surface-container-lowest px-space-sm py-0.5 rounded-full text-label-md font-semibold flex items-center gap-1">
                <Icon name="timer" className="text-[14px]!" /> {item.activeTime ?? item.time} mins
              </div>
            </div>
            <div className="p-space-lg flex flex-col flex-grow justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center gap-space-xs">
                  <span className="text-primary text-label-md font-bold">{item.calories} kcal</span>
                  <span className="text-outline-variant">•</span>
                  <span className="text-secondary text-label-md font-semibold">{item.protein}g Protein</span>
                </div>
                <h3 className="text-headline-sm font-bold text-inverse-surface group-hover:text-primary transition-colors">
                  {item.title || item.name}
                </h3>
                <p className="text-body-sm text-secondary line-clamp-2">{item.summary || item.description}</p>
              </div>
              <Link
                className="inline-flex items-center justify-between text-primary text-label-lg font-bold group-hover:translate-x-1 transition-transform"
                to={paths.recipes + '/' + item.id}
              >
                <span>View Recipe</span>
                <Icon name="arrow_forward" className="text-[18px]!" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
