import { Link } from 'react-router-dom'
import FitnessImage from './FitnessImage'
import type { Workout } from '../types/fitness'

interface Category {
  name: string
  image: string
  level: string
  duration: string
  description: string
  count: string
}
export default function CategoryCard({ category, workout }: { category: Category; workout?: Workout }) {
  return (
    <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group">
      <div className="relative h-48 overflow-hidden bg-surface-container">
        <FitnessImage
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          name={category.image}
          alt={category.name}
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface text-label-md px-3 py-1 rounded-full shadow-sm">
            {category.level}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 bg-inverse-surface/85 backdrop-blur-sm text-inverse-on-surface text-label-md px-2.5 py-0.5 rounded-full flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]!">schedule</span>
          <span>{category.duration}</span>
        </div>
      </div>
      <div className="p-space-lg flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-headline-sm font-bold text-on-surface group-hover:text-primary transition-colors">
            {category.name}
          </h3>
          <p className="text-body-sm text-on-surface-variant mt-space-xs">{category.description}</p>
        </div>
        <div className="mt-space-lg pt-space-sm flex items-center justify-between">
          <span className="text-label-md text-on-secondary-container">{category.count}</span>
          {workout && (
            <Link
              className="inline-flex items-center gap-1 text-primary hover:text-on-primary-container text-label-lg font-semibold"
              to={'/fitness/workouts/' + workout.id}
            >
              <span>Explore Workouts</span>
              <span className="material-symbols-outlined text-[16px]!">chevron_right</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
