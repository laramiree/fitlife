import type { Plan } from '../types/fitness'
import FitnessImage from './FitnessImage'
interface PlanProps {
  plan: Plan
  onOpen: (plan: Plan, action: string) => void
}

export default function PlanCard({ plan, onOpen }: PlanProps) {
  const beginner = plan.level === 'Beginner'
  const intermediate = plan.level === 'Intermediate'
  const image = beginner ? 'foundations' : intermediate ? 'accelerator' : 'athletic'
  const icon = beginner ? 'spa' : intermediate ? 'bolt' : 'speed'
  const block = beginner ? 'Block' : intermediate ? 'Split' : 'Periodized'
  const preview = beginner ? 'Week 1 Preview' : intermediate ? 'Week 3 Preview' : 'Block 2 / Week 6'
  const badge = beginner ? 'bg-primary-container' : intermediate ? 'bg-tertiary' : 'bg-inverse-surface'
  const action = beginner ? 'syllabus' : intermediate ? 'timer' : 'calculator'
  const secondary = beginner
    ? 'View Syllabus & Movement Demos'
    : intermediate
      ? 'Preview Interval Timers'
      : 'Calculate Training Maxes'
  return (
    <div
      className="plan-card relative flex flex-col bg-surface-container-lowest rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
      id={'card-' + plan.id}
    >
      {plan.popular && (
        <div className="absolute z-10 whitespace-nowrap -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-inverse-surface text-inverse-on-surface text-label-md font-semibold shadow-md flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[14px]! text-primary-fixed">star</span>
          Most Popular Split
        </div>
      )}
      <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-6">
        <FitnessImage name={image} alt={plan.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-2 right-2 flex flex-wrap gap-1 items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-sm text-on-surface text-label-md">
            <span className="material-symbols-outlined text-[16px]!">{icon}</span> {plan.weeks}-Week {block}
          </span>
          <span className={'px-3 py-1 rounded-full text-white text-label-md ' + badge}>{plan.level}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <span className="px-2.5 py-0.5 rounded-full bg-primary-container/15 text-on-primary-container text-label-md">
          {plan.daysPerWeek} Days/Week
        </span>
        <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-secondary text-label-md">
          {plan.duration}
        </span>
      </div>
      <h2 className="text-headline-md text-on-surface tracking-tight mb-2">{plan.title}</h2>
      <p className="text-body-md text-secondary mb-6 leading-relaxed">{plan.description}</p>
      <div className="bg-surface-container-low rounded-2xl p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-label-lg text-on-surface">Weekly Schedule Flow</span>
          <span className="text-label-md text-secondary">{preview}</span>
        </div>
        <div className="space-y-2">
          {plan.schedule.map((day, index) => (
            <div
              className={
                'flex items-center justify-between gap-1 p-2 rounded-xl ' +
                (day.duration === 'Rest Day' ? 'bg-surface-container-high/60' : 'bg-white')
              }
              key={index}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-primary-container/15 text-on-primary-container flex items-center justify-center text-label-md font-bold shrink-0">
                  {day.day}
                </span>
                <span className="text-body-sm text-on-surface font-medium">{day.name}</span>
              </div>
              <span className="text-label-md text-secondary shrink-0">{day.duration}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-2 mb-6">
        {plan.features.map((feature) => (
          <div className="flex items-center gap-2 text-on-surface" key={feature}>
            <span className="material-symbols-outlined text-[18px]! text-primary-container">check_circle</span>
            <span className="text-body-sm">{feature}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-4 flex flex-col gap-2">
        <button
          className={
            'w-full py-3 rounded-full text-white text-label-lg shadow-sm hover:brightness-110 flex justify-center gap-2 ' +
            (beginner ? 'bg-primary-container' : 'bg-inverse-surface')
          }
          onClick={() => onOpen(plan, 'plan')}
        >
          <span>
            {beginner ? 'Enroll in ' : 'View Full '}
            {plan.weeks}-Week Plan
          </span>
          <span className="material-symbols-outlined text-[18px]!">arrow_forward</span>
        </button>
        <button
          className="w-full py-2.5 rounded-full bg-transparent hover:bg-surface-container-low text-secondary text-label-lg transition-colors"
          onClick={() => onOpen(plan, action)}
        >
          {secondary}
        </button>
      </div>
    </div>
  )
}
