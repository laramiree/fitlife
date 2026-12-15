import FitnessImage from '../FitnessImage'
import type { Workout } from '../../types/fitness'

export default function WorkoutOverview({ workout }: { workout: Workout }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter rounded-lg bg-surface-container-lowest shadow-md overflow-hidden p-space-md lg:p-space-lg">
      <div
        className={
          'relative rounded-2xl overflow-hidden min-h-[340px] md:min-h-[420px] flex items-end ' +
          (workout.featured ? 'lg:col-span-8' : 'lg:col-span-12')
        }
      >
        <FitnessImage
          className="absolute inset-0 w-full h-full object-cover"
          name={workout.image}
          alt={workout.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/30 to-transparent" />
        <div className="relative z-10 p-space-lg flex flex-col sm:flex-row items-start sm:items-end justify-between w-full gap-space-md text-on-primary">
          <div className="flex flex-col gap-1">
            <span className="text-label-md uppercase tracking-wider text-primary-fixed">
              Target Output Phase
            </span>
            <p className="text-headline-sm text-white">
              {workout.featured ? 'Compound Rhythms • Zone 2 Aerobic Base' : workout.target}
            </p>
          </div>
          <div className="flex items-center gap-2 bg-surface-container-lowest/20 backdrop-blur-md px-3.5 py-1.5 rounded-full">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse" />
            <span className="text-label-md text-white">Active Form Guard: ON</span>
          </div>
        </div>
      </div>
      {workout.featured && <IntensityBlueprint totalSets={workout.exercises.length * 3} />}
    </div>
  )
}

function IntensityBlueprint({ totalSets }: { totalSets: number }) {
  return (
    <div className="lg:col-span-4 flex flex-col justify-between gap-space-md bg-surface-container-low rounded-2xl p-space-md">
      <div className="flex flex-col gap-space-sm">
        <div className="flex items-center justify-between">
          <span className="text-label-lg text-on-surface font-semibold">Intensity Blueprint</span>
          <span className="text-label-md text-primary font-semibold">Adaptive Load</span>
        </div>
        <p className="text-body-sm text-on-surface-variant">
          Calibrated to maximize peripheral muscular recruitment without placing stress on lumbar or knee
          joints.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-space-sm">
        <div className="p-3 bg-surface-container-lowest rounded-2xl flex flex-col gap-1 shadow-sm">
          <span className="text-label-md text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]! text-primary">speed</span> Pace
          </span>
          <span className="text-headline-sm text-on-surface">2:1 Tempo</span>
          <span className="text-body-sm text-on-surface-variant">Controlled eccentrics</span>
        </div>
        <div className="p-3 bg-surface-container-lowest rounded-2xl flex flex-col gap-1 shadow-sm">
          <span className="text-label-md text-on-surface-variant flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]! text-tertiary">favorite</span> Avg. HR
          </span>
          <span className="text-headline-sm text-on-surface">122 – 138</span>
          <span className="text-body-sm text-on-surface-variant">BPM Aerobic band</span>
        </div>
      </div>
      <div className="p-4 bg-surface-container-lowest rounded-2xl shadow-sm flex items-center gap-4">
        <div className="relative w-16 h-16 flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-surface-container"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
            />
            <path
              className="text-primary-container"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeDasharray="100, 100"
              strokeLinecap="round"
              strokeWidth="3.5"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-[24px]!">verified</span>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-label-lg text-on-surface font-semibold">100% Zero-Equipment</span>
          <span className="text-body-sm text-on-surface-variant">Apartment friendly • No jumping needed</span>
        </div>
      </div>
      <div className="flex items-center justify-between text-on-surface-variant text-label-md px-1">
        <span>
          Total Sets: <strong className="text-on-surface font-semibold">{totalSets}</strong>
        </span>
        <span>•</span>
        <span>
          Rest Total: <strong className="text-on-surface font-semibold">8m 30s</strong>
        </span>
        <span>•</span>
        <span>
          RPE: <strong className="text-primary font-semibold">5 / 10</strong>
        </span>
      </div>
    </div>
  )
}
