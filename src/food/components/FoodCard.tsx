import Icon from '../../components/ui/Icon'
import { images } from '../assets/images'
import type { Food } from '../types/catalog'

export default function FoodCard({ food }: { food: Food }) {
  let color = 'bg-emerald-100 text-emerald-800'
  if (food.category === 'Proteins') color = 'bg-sky-100 text-sky-800'
  if (food.giLabel.startsWith('Med')) color = 'bg-amber-100 text-amber-800'
  return (
    <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          data-photo={food.image}
          src={images[food.image]}
          alt={food.alt || food.name}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-x-3 top-3 flex flex-wrap gap-1 justify-between pointer-events-none text-label-md">
          <span className="bg-[#0F172A]/80 backdrop-blur-xs text-white px-2.5 py-1 rounded-full">
            {food.season}
          </span>
          <span className={'px-2.5 py-1 rounded-full ' + color}>{food.giLabel}</span>
        </div>
      </div>
      <div className="p-space-md flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between">
            <h4 className="text-headline-sm text-on-surface">{food.name}</h4>
            {food.category === 'Fruits' && (
              <Icon name="verified" className="text-emerald-600 text-body-md! filled" />
            )}
          </div>
          <p className="text-body-sm text-on-surface-variant mt-1">{food.description}</p>
          <div className="flex flex-wrap gap-1.5 mt-space-sm">
            {food.nutrients.map((nutrient) => (
              <span
                className="bg-surface-container px-2 py-0.5 rounded text-on-surface-variant text-label-md"
                key={nutrient}
              >
                {nutrient}
              </span>
            ))}
          </div>
        </div>
        {food.category === 'Vegetables' ? (
          <div className="mt-space-md bg-surface-container-low p-2 rounded-xl text-on-surface-variant text-xs">
            <span className="font-semibold text-primary">Prep Tip: </span>
            {food.benefit}
          </div>
        ) : (
          <div
            className={
              'pt-space-sm border-t border-surface-container-high/60 flex items-center justify-between text-secondary text-body-sm ' +
              (food.category === 'Fruits' ? 'mt-space-sm' : 'mt-space-md')
            }
          >
            {food.benefit}
            {food.icon && <Icon name={food.icon} className="text-body-sm! text-primary" />}
          </div>
        )}
      </div>
    </div>
  )
}
