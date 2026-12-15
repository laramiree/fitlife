import type { Plan } from '../../types/fitness'

interface ScheduleProps {
  plans: Plan[]
  onSelectDay: (plan: Plan, index: number) => void
}

function dayColor(type: string) {
  if (type === 'Rest') return 'bg-surface-container text-secondary'
  if (['HIIT', 'Cardio', 'VO2 Max', 'Endurance'].includes(type))
    return 'bg-tertiary-container/20 text-on-tertiary-container'
  if (['Core', 'Recovery', 'Deload'].includes(type)) return 'bg-secondary-container text-secondary'
  return 'bg-primary-container/20 text-on-primary-container'
}

export default function WeeklySchedule({ plans, onSelectDay }: ScheduleProps) {
  if (plans.length === 0) return null
  return (
    <div className="w-full bg-surface-container-low py-16">
      <div className="max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-primary text-label-lg mb-1">
              <span className="material-symbols-outlined text-[18px]!">calendar_view_week</span>
              Comparative Matrix
            </div>
            <h2 className="text-headline-lg-mobile sm:text-headline-lg text-on-surface tracking-tight">
              Weekly Schedule at a Glance
            </h2>
            <p className="text-body-md text-secondary mt-1">
              Compare distribution, volume, and rest pacing across all three training tiers.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 bg-surface-container-lowest px-4 py-2.5 rounded-full shadow-sm">
            <div className="flex items-center gap-1.5 text-label-md text-on-surface">
              <span className="w-3 h-3 rounded-full bg-primary-container" />
              Strength
            </div>
            <div className="flex items-center gap-1.5 text-label-md text-on-surface">
              <span className="w-3 h-3 rounded-full bg-tertiary-container" />
              Cardio & Conditioning
            </div>
            <div className="flex items-center gap-1.5 text-label-md text-on-surface">
              <span className="w-3 h-3 rounded-full bg-secondary-fixed" />
              Mobility & Recovery
            </div>
            <div className="flex items-center gap-1.5 text-label-md text-on-surface">
              <span className="w-3 h-3 rounded-full bg-surface-dim" />
              Rest Day
            </div>
          </div>
        </div>
        <div className="w-full bg-surface-container-lowest rounded-3xl p-6 shadow-md overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse text-left">
            <thead>
              <tr className="border-b-0">
                <th className="pb-4 text-label-lg text-secondary uppercase tracking-wider w-44">Tier Plan</th>
                <th className="pb-4 text-label-lg text-on-surface text-center">Mon</th>
                <th className="pb-4 text-label-lg text-on-surface text-center">Tue</th>
                <th className="pb-4 text-label-lg text-on-surface text-center">Wed</th>
                <th className="pb-4 text-label-lg text-on-surface text-center">Thu</th>
                <th className="pb-4 text-label-lg text-on-surface text-center">Fri</th>
                <th className="pb-4 text-label-lg text-on-surface text-center">Sat</th>
                <th className="pb-4 text-label-lg text-on-surface text-center">Sun</th>
              </tr>
            </thead>
            <tbody className="divide-y-0 space-y-4">
              {plans.map((plan) => (
                <tr className="group" key={plan.id}>
                  <td className="py-4 pr-4">
                    <div className="text-headline-sm text-on-surface">{plan.level}</div>
                    <div className="text-label-md text-secondary">
                      {plan.daysPerWeek} Workouts • {plan.weeklyMinutes} min
                    </div>
                  </td>
                  {plan.schedule.map((day, index) => (
                    <td key={index} className="p-2">
                      <button
                        onClick={() => onSelectDay(plan, index)}
                        className={
                          'w-full p-2.5 rounded-2xl text-center hover:scale-105 transition-transform ' +
                          dayColor(day.type)
                        }
                      >
                        <span className="block text-label-md font-semibold">{day.type}</span>
                        <span className="block text-body-sm text-secondary">{day.summary}</span>
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
