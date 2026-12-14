import CategoryCard from '../CategoryCard'
import type { Workout } from '../../types/fitness'

const categories = [
  {
    name: 'High-Energy Cardio',
    level: 'All Levels',
    duration: '15–45 min',
    description:
      'HIIT intervals, steady-state pacing, and low-impact aerobics designed to maximize caloric output and aerobic stamina.',
    image: 'cardio',
    count: '28 Workouts',
  },
  {
    name: 'Functional Strength',
    level: 'Intermediate',
    duration: '30–60 min',
    description:
      'Compound resistance circuits, core anti-rotation, and free weight structures engineered to build lean muscle density safely.',
    image: 'strength',
    count: '34 Workouts',
  },
  {
    name: 'Flexibility & Mobility',
    level: 'All Levels',
    duration: '15–30 min',
    description:
      'Dynamic range-of-motion drills, hip openers, thoracic releases, and joint decompression to dissolve daily postural tension.',
    image: 'mobility',
    count: '22 Workouts',
  },
  {
    name: 'Mindful Stretching',
    level: 'Gentle',
    duration: '10–20 min',
    description:
      'Static decompression routines, nighttime wind-downs, and myofascial resets to prep your nervous system for sound sleep.',
    image: 'stretching',
    count: '16 Workouts',
  },
  {
    name: 'At-Home Bodyweight',
    level: 'No Equipment',
    duration: '20–40 min',
    description:
      'Space-efficient calisthenics protocols engineered specifically for apartment living room footprints with zero gear prerequisites.',
    image: 'home',
    count: '25 Workouts',
  },
  {
    name: 'Beginner Essentials',
    level: 'Beginner',
    duration: '15–25 min',
    description:
      'Zero intimidation start points. Gentle mastery of fundamental movement patterns like hip hinges, squats, and controlled spinal aligns.',
    image: 'beginner',
    count: '19 Workouts',
  },
]

interface CategoryProps {
  workouts: Workout[]
  loading: boolean
  error: boolean
}

export default function WorkoutCategories({ workouts, loading, error }: CategoryProps) {
  return (
    <section className="w-full py-margin-lg bg-surface">
      {loading && (
        <p role="status" className="text-center">
          Loading workouts…
        </p>
      )}
      {error && (
        <p role="alert" className="text-center">
          Could not load workouts. Please try again later.
        </p>
      )}
      {!loading && !error && workouts.length === 0 && <p className="text-center">No workouts available.</p>}
      <div className="max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter md:px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-gutter-lg">
          <div>
            <span className="text-label-md uppercase tracking-wider text-primary font-bold">
              Curated Catalog
            </span>
            <h2 className="text-headline-lg-mobile sm:text-headline-lg font-bold text-on-surface mt-1">
              Explore Workout Categories
            </h2>
            <p className="text-body-md text-on-surface-variant mt-1">
              Purpose-built protocols classified by training mechanics and objective focus.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-on-surface-variant">Filter by equipment or experience level anytime.</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg" id="categories">
          {categories.map((category) => (
            <CategoryCard
              key={category.image}
              category={category}
              workout={workouts.find((item) => item.category === category.image)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
