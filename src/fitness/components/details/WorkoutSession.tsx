import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import WorkoutTimer from '../WorkoutTimer'
import WorkoutOverview from './WorkoutOverview'
import type { Workout } from '../../types/fitness'

interface SessionProps {
  workout: Workout
  saved: boolean
  toggleSave: () => void
}

export default function WorkoutSession({ workout, saved, toggleSave }: SessionProps) {
  const [session, setSession] = useState(false)
  const words = workout.title.split(' ')
  const titleStart = words.slice(0, -2).join(' ')
  const titleEnd = words.slice(-2).join(' ')
  useEffect(() => {
    if (session) document.getElementById('interactive-tray')?.scrollIntoView({ block: 'center' })
  }, [session])
  return (
    <>
      <div className="flex items-center justify-between w-full">
        <Link
          className="group inline-flex items-center gap-2 text-on-surface hover:text-primary transition-colors py-1.5 px-3 -ml-3 rounded-full hover:bg-surface-container-high/60"
          to="/fitness"
        >
          <span className="material-symbols-outlined text-[20px]! transition-transform duration-200 group-hover:-translate-x-1">
            arrow_back
          </span>
          <span className="text-label-lg">Back to Fitness & Exercises</span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-label-md text-on-surface-variant bg-surface-container px-3 py-1 rounded-full uppercase tracking-wider">
            Routine #{workout.id}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-space-md">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-label-md shadow-sm">
            <span className="material-symbols-outlined text-[16px]! filled">check_circle</span> {workout.level}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface text-label-md">
            <span className="material-symbols-outlined text-[16px]! text-primary">schedule</span>{' '}
            {workout.duration} Minutes
          </span>
          {workout.calories > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface text-label-md">
              <span className="material-symbols-outlined text-[16px]! text-error">local_fire_department</span>{' '}
              {workout.calories} {workout.featured && '– 260'} kcal
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface text-label-md">
            <span className="material-symbols-outlined text-[16px]! text-tertiary">fitness_center</span>{' '}
            {workout.equipment}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface text-label-md">
            <span className="material-symbols-outlined text-[16px]! text-primary">adjust</span>{' '}
            {workout.target}
          </span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
          <div className="max-w-3xl flex flex-col gap-space-sm">
            <h1 className="text-headline-lg-mobile sm:text-headline-lg text-on-surface tracking-tight">
              {titleStart} <span className="text-primary-container font-extrabold">{titleEnd}</span>
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl">{workout.description}</p>
          </div>
          <div className="flex items-center flex-wrap gap-2 sm:gap-2.5 flex-shrink-0">
            <button
              className="inline-flex items-center justify-center gap-2 px-3 sm:px-6 py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary text-label-lg shadow-md hover:shadow-lg transition-all active:scale-95"
              id="start-session-btn"
              type="button"
              onClick={() => setSession(true)}
            >
              <span className="material-symbols-outlined text-[20px]! filled">play_arrow</span>
              Start Interactive Session
            </button>
            <button
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container-high transition-all active:scale-95"
              id="save-btn"
              type="button"
              onClick={toggleSave}
              aria-label={saved ? 'Remove bookmark' : 'Save workout'}
              aria-pressed={saved}
            >
              <span
                className={
                  saved ? 'material-symbols-outlined filled text-primary' : 'material-symbols-outlined'
                }
                id="save-icon"
              >
                {saved ? 'bookmark' : 'bookmark_border'}
              </span>
            </button>
            <button
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container-high transition-all active:scale-95"
              type="button"
              onClick={() => window.print()}
              aria-label="Print workout"
            >
              <span className="material-symbols-outlined text-[22px]!">print</span>
            </button>
          </div>
        </div>
      </div>
      <WorkoutOverview workout={workout} />
      {session && <WorkoutTimer duration={workout.duration} onClose={() => setSession(false)} />}
    </>
  )
}
