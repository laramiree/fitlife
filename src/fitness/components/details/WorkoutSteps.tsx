import ExerciseCard from '../ExerciseCard'
import type { Workout } from '../../types/fitness'

interface StepProps {
  workout: Workout
}

export function WarmUp({ workout }: StepProps) {
  return (
    <section className="flex flex-col gap-space-md">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary text-label-lg font-bold">
            1
          </div>
          <h2 className="text-headline-md text-on-surface tracking-tight">Warm-Up Protocol</h2>
        </div>
        <span className="text-label-md text-on-surface-variant font-medium bg-surface-container px-3 py-1 rounded-full self-start sm:self-auto">
          Phase 1 • 5 Minutes Non-Stop Flow
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {workout.warmup.map((move) => (
          <div
            className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md"
            key={move.name}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-label-md text-primary bg-primary-fixed/30 px-2.5 py-0.5 rounded-full font-semibold">
                  {move.seconds} Seconds
                </span>
                <span className="material-symbols-outlined text-on-surface-variant text-[20px]!">
                  {move.icon}
                </span>
              </div>
              <h3 className="text-headline-sm text-on-surface">{move.name}</h3>
              <p className="text-body-sm text-on-surface-variant">{move.description}</p>
            </div>
            <div className="pt-2 flex items-center gap-2 text-on-surface-variant text-label-md">
              <span className="material-symbols-outlined text-[16px]! text-primary">check</span>
              <span>{move.note}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function MainCircuit({ workout }: StepProps) {
  return (
    <section className="flex flex-col gap-space-lg">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary text-label-lg font-bold">
            2
          </div>
          <div className="flex flex-col">
            <h2 className="text-headline-md text-on-surface tracking-tight">Main Circuit Exercises</h2>
            <p className="text-body-sm text-on-surface-variant">
              Perform in succession. Rest 60s between complete circuit rounds (3 total rounds).
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-label-md text-on-surface-variant">
          <span className="w-3 h-3 rounded-full bg-primary-container" />
          <span>{workout.exercises.length} Core Movements</span>
        </div>
      </div>
      <div className="flex flex-col gap-gutter">
        {workout.exercises.map((exercise, index) => (
          <ExerciseCard
            key={exercise.name}
            exercise={exercise}
            number={index + 1}
            total={workout.exercises.length}
          />
        ))}
      </div>
    </section>
  )
}

export function CoolDown({ workout }: StepProps) {
  return (
    <section className="flex flex-col gap-space-md">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary text-label-lg font-bold">
            3
          </div>
          <h2 className="text-headline-md text-on-surface tracking-tight">Cool-Down & Decompression</h2>
        </div>
        <span className="text-label-md text-on-surface-variant font-medium bg-surface-container px-3 py-1 rounded-full self-start sm:self-auto">
          5 Minutes Parasympathetic Recovery
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {workout.cooldown.map((move) => (
          <div
            className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm hover:shadow-md transition-all flex flex-col gap-space-sm"
            key={move.name}
          >
            <div className="flex items-center justify-between">
              <span className="text-label-md text-primary bg-primary-fixed/30 px-2.5 py-0.5 rounded-full font-semibold">
                {move.seconds} Seconds
              </span>
              <span className="material-symbols-outlined text-primary text-[20px]!">spa</span>
            </div>
            <h3 className="text-headline-sm text-on-surface">{move.name}</h3>
            <p className="text-body-sm text-on-surface-variant">{move.description}</p>
            <div className="mt-auto pt-2 flex items-center gap-1.5 text-on-surface-variant text-label-md">
              <span className="material-symbols-outlined text-[16px]! text-primary">schedule</span>
              <span>{move.note}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const rules = [
  {
    icon: 'water_drop',
    title: 'Hydration Pacing',
    text: 'Sip 2–4 oz of room-temperature water between exercise blocks. Avoid large gulps during active movement circuits.',
  },
  {
    icon: 'air',
    title: 'Breathing Mechanics',
    text: 'Always exhale audibly during exertion (pressing or standing up) and inhale steadily during the eccentric lowering phase.',
  },
  {
    icon: 'warning',
    title: 'Listen & Modify',
    text: 'Sharp or localized joint discomfort is an immediate signal to stop. Muscle fatigue is expected; joint pain is not.',
  },
]

export function SafetyRules() {
  return (
    <section className="rounded-lg bg-surface-container-low p-space-md md:p-space-lg shadow-sm">
      <div className="flex flex-col md:flex-row items-start gap-space-md">
        <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center flex-shrink-0 shadow-sm">
          <span className="material-symbols-outlined text-[24px]!">health_and_safety</span>
        </div>
        <div className="flex flex-col gap-space-sm flex-1">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-headline-sm text-on-surface">Essential Safety & Form Rules</h3>
            <span className="text-label-md text-primary font-semibold uppercase tracking-wider bg-surface-container-lowest px-3 py-1 rounded-full shadow-sm">
              Clinical Guidance
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter pt-1">
            {rules.map((rule) => (
              <div key={rule.title} className="flex flex-col gap-1">
                <span className="text-label-lg text-on-surface font-semibold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]!">{rule.icon}</span>
                  {rule.title}
                </span>
                <p className="text-body-sm text-on-surface-variant">{rule.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
