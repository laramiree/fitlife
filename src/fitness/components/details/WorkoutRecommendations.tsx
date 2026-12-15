import { Link } from 'react-router-dom'
import FitnessImage from '../FitnessImage'
import type { Workout } from '../../types/fitness'

export default function WorkoutRecommendations({ recommendations }: { recommendations: Workout[] }) {
  if (recommendations.length === 0) return null

  return (
    <section className="flex flex-col gap-space-md pt-2">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-headline-md text-on-surface tracking-tight">Recommended Follow-Ups</h2>
          <p className="text-body-sm text-on-surface-variant">
            Continue your weekly progression with complementary micro-routines.
          </p>
        </div>
        <Link
          className="text-label-lg text-primary hover:text-surface-tint font-semibold flex items-center gap-1 transition-colors"
          to="/fitness/plans"
        >
          View All Plans
          <span className="material-symbols-outlined text-[18px]!">chevron_right</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {recommendations.map((next) => (
          <Link
            className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
            to={'/fitness/workouts/' + next.id}
            key={next.id}
          >
            <div className="relative h-44 overflow-hidden bg-surface-container">
              <FitnessImage
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                name={next.image}
                alt={next.title}
              />
              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-inverse-surface/80 backdrop-blur-sm text-white text-label-md">
                {next.duration} Mins
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-label-md font-semibold">
                {next.level}
              </span>
            </div>
            <div className="p-space-md flex flex-col justify-between flex-1 gap-space-sm">
              <div className="flex flex-col gap-1">
                <h3 className="text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                  {next.title}
                </h3>
                <p className="text-body-sm text-on-surface-variant">{next.description}</p>
              </div>
              <div className="flex items-center justify-between pt-2 text-on-surface-variant text-label-md">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]! text-error">
                    local_fire_department
                  </span>{' '}
                  {next.calories} kcal
                </span>
                <span className="flex items-center gap-1 font-semibold text-primary">
                  Explore <span className="material-symbols-outlined text-[16px]!">arrow_forward</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
