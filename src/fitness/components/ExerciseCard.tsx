import { useState } from 'react'
import type { Exercise } from '../types/fitness'
import FitnessImage from './FitnessImage'

interface Props {
  exercise: Exercise
  number: number
  total: number
}

export default function ExerciseCard({ exercise, number, total }: Props) {
  const [completed, setCompleted] = useState<number[]>([])
  function toggleSet(set: number) {
    if (completed.includes(set)) setCompleted(completed.filter((item) => item !== set))
    else setCompleted([...completed, set])
  }
  return (
    <article className="bg-surface-container-lowest rounded-lg p-space-md md:p-space-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
        <div className="lg:col-span-4 relative rounded-2xl overflow-hidden aspect-[4/3] bg-surface-container">
          <FitnessImage className="w-full h-full object-cover" name={exercise.image} alt={exercise.name} />
          <div className="absolute top-3 left-3 bg-inverse-surface/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-label-md">
            Ex. {number} / {total}
          </div>
        </div>
        <div className="lg:col-span-8 flex flex-col justify-between gap-space-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-headline-md text-on-surface">{exercise.name}</h3>
              <span className="text-label-md text-on-surface-variant uppercase tracking-wider">
                {exercise.target}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-surface-container text-label-md text-on-surface font-semibold">
                {exercise.reps}
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container text-label-md text-primary font-semibold">
                {exercise.rest}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm bg-surface-container-low p-space-md rounded-2xl">
            {exercise.tips.map((tip, index) => (
              <div className="flex items-start gap-2.5" key={tip.title}>
                <span className="material-symbols-outlined text-primary text-[20px]! flex-shrink-0 mt-0.5">
                  {index === 3 ? 'lightbulb' : 'verified'}
                </span>
                <div className="flex flex-col">
                  <span className="text-label-lg text-on-surface font-semibold">{tip.title}</span>
                  <span className="text-body-sm text-on-surface-variant">{tip.text}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="text-label-md text-on-surface-variant">Log Set Completion:</span>
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((set) => (
                <button
                  className={
                    'px-3 py-1 rounded-full text-label-md transition-colors ' +
                    (completed.includes(set)
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container text-on-surface hover:bg-primary-container/30')
                  }
                  type="button"
                  onClick={() => toggleSet(set)}
                  aria-pressed={completed.includes(set)}
                  key={set}
                >
                  Set {set}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
