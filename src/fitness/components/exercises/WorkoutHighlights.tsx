import { Link } from 'react-router-dom'
import FitnessImage from '../FitnessImage'
import type { Workout } from '../../types/fitness'

export function FeaturedWorkout({ featured }: { featured?: Workout }) {
  return (
    <section className="w-full py-margin-lg bg-surface-container-low">
      {featured && (
        <div className="max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter md:px-gutter-lg">
          <div className="bg-surface-container-lowest rounded-3xl p-space-md sm:p-space-lg md:p-gutter-lg shadow-md overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
              <div className="lg:col-span-7 flex flex-col gap-space-sm">
                <div className="flex items-center gap-2">
                  <span className="bg-primary text-on-primary text-label-md uppercase tracking-wider px-3 py-1 rounded-full">
                    Workout of the Week
                  </span>
                  <span className="text-on-surface-variant text-label-md flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]! text-primary-container filled">
                      star
                    </span>
                    <span>4.9 / 5 (850+ ratings)</span>
                  </span>
                </div>
                <h2 className="text-headline-lg-mobile sm:text-headline-lg font-bold text-on-surface">
                  {featured.title}
                </h2>
                <p className="text-body-md text-on-surface-variant">{featured.description}</p>
                <div className="grid grid-cols-3 gap-3 py-space-sm max-w-lg">
                  <div className="bg-surface p-3 rounded-2xl flex flex-col">
                    <span className="text-label-md text-on-surface-variant">Duration</span>
                    <span className="text-headline-sm font-bold text-on-surface">
                      {featured.duration} Mins
                    </span>
                  </div>
                  <div className="bg-surface p-3 rounded-2xl flex flex-col">
                    <span className="text-label-md text-on-surface-variant">Intensity</span>
                    <span className="text-headline-sm font-bold text-primary">{featured.level}</span>
                  </div>
                  <div className="bg-surface p-3 rounded-2xl flex flex-col">
                    <span className="text-label-md text-on-surface-variant">Gear Needed</span>
                    <span className="text-headline-sm font-bold text-on-surface">{featured.equipment}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {featured.exercises.map((exercise) => (
                    <span
                      className="bg-surface-container px-3 py-1 rounded-full text-label-md text-on-surface"
                      key={exercise.name}
                    >
                      {exercise.name}
                    </span>
                  ))}
                </div>
                <div className="pt-space-md">
                  <Link
                    className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-label-lg px-8 py-3.5 rounded-full shadow-md transition-all"
                    to={'/fitness/workouts/' + featured.id}
                  >
                    <span>View Workout Details</span>
                    <span className="material-symbols-outlined text-[18px]!">play_circle</span>
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 relative">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-surface-container">
                  <FitnessImage
                    className="w-full h-full object-cover"
                    name="featured"
                    alt="Coach guiding an athlete through a floor exercise"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/60 via-transparent to-transparent flex items-end p-4">
                    <div className="bg-surface-container-lowest/90 backdrop-blur-md px-3.5 py-1.5 rounded-full flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
                      <span className="text-on-surface font-semibold">Guided by Coach Maya Lin, CSCS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export function PlanInvitation() {
  return (
    <section className="w-full py-margin-lg bg-surface">
      <div className="max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter md:px-gutter-lg">
        <div className="bg-inverse-surface text-inverse-on-surface rounded-3xl p-space-lg sm:p-gutter-lg relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-tertiary/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter">
            <div className="max-w-2xl flex flex-col gap-space-xs">
              <div className="inline-flex items-center gap-2 text-primary-fixed text-label-md uppercase tracking-wider font-bold">
                <span className="material-symbols-outlined text-[18px]!">calendar_month</span>
                <span>Structured Training Programs</span>
              </div>
              <h2 className="text-headline-lg-mobile sm:text-headline-lg font-bold text-inverse-on-surface">
                Ready for a structured routine?
              </h2>
              <p className="text-body-lg text-secondary-fixed-dim">
                Explore our 4-Week Beginner, Intermediate, and Advanced Workout Plans engineered for steady
                progressive overload with auto-regulated rest intervals.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-1.5 text-inverse-on-surface text-label-md">
                  <span className="material-symbols-outlined text-primary-container text-[18px]!">
                    check_circle
                  </span>
                  <span>Day-by-day scheduling</span>
                </div>
                <div className="flex items-center gap-1.5 text-inverse-on-surface text-label-md">
                  <span className="material-symbols-outlined text-primary-container text-[18px]!">
                    check_circle
                  </span>
                  <span>Interactive completion logs</span>
                </div>
                <div className="flex items-center gap-1.5 text-inverse-on-surface text-label-md">
                  <span className="material-symbols-outlined text-primary-container text-[18px]!">
                    check_circle
                  </span>
                  <span>Zero guesswork progressions</span>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <Link
                className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-label-lg px-8 py-4 rounded-full shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                to="/fitness/plans"
              >
                <span>Explore Workout Plans</span>
                <span className="material-symbols-outlined text-[20px]!">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
