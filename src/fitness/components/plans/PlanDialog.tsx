import { useState } from 'react'
import { Link } from 'react-router-dom'
import FitnessImage from '../FitnessImage'
import WorkoutTimer from '../WorkoutTimer'
import TrainingMax from '../TrainingMax'
import FitnessDialog from '../FitnessDialog'
import type { Plan } from '../../types/fitness'

interface PlanDialogProps {
  plan: Plan
  action: string
  initialDay: number
  onClose: () => void
}

export default function PlanDialog({ plan, action, initialDay, onClose }: PlanDialogProps) {
  const [panel, setPanel] = useState(action)
  const [day, setDay] = useState(initialDay)

  function openDay(index: number) {
    setDay(index)
    setPanel('day')
  }

  return (
    <FitnessDialog onClose={onClose}>
      {panel === 'calculator' && <TrainingMax />}
      {panel === 'timer' && <WorkoutTimer duration={1} />}
      {(panel === 'plan' || panel === 'syllabus') && (
        <>
          <h2 className="text-headline-md">{plan.title}</h2>
          <p>
            {plan.weeks} weeks · {plan.daysPerWeek} days per week · {plan.duration}
          </p>
          <p>{plan.description}</p>
          {panel === 'syllabus' && (
            <div className="grid grid-cols-3 gap-2">
              {['squat', 'pushup', 'bridge'].map((name) => (
                <figure key={name}>
                  <FitnessImage
                    name={name}
                    alt={name}
                    className="rounded-2xl w-full aspect-square object-cover"
                  />
                  <figcaption className="text-center text-label-md capitalize">{name}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {plan.schedule.map((item, index) => (
            <button key={index} className="text-left text-primary" onClick={() => openDay(index)}>
              {item.day} · {item.name} ({item.duration})
            </button>
          ))}
          <Link className="text-primary font-bold" to="/fitness">
            Explore Exercises →
          </Link>
        </>
      )}
      {panel === 'day' && (
        <>
          <h2 className="text-headline-md">{plan.schedule[day].name}</h2>
          <p>
            {plan.level} · {plan.schedule[day].duration}
          </p>
          <p>
            {plan.schedule[day].type} · {plan.schedule[day].summary}
          </p>
          <button onClick={() => setPanel('plan')} className="text-primary">
            View weekly plan
          </button>
        </>
      )}
    </FitnessDialog>
  )
}
