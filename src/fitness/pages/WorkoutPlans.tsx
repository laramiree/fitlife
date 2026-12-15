import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import PlanCard from '../components/PlanCard'
import PlanHeader from '../components/plans/PlanHeader'
import WeeklySchedule from '../components/plans/WeeklySchedule'
import PlanDialog from '../components/plans/PlanDialog'
import PlanResources from '../components/plans/PlanResources'
import type { Plan } from '../types/fitness'
import { getPlans } from '../api/fitnessApi'

interface PlanSelection {
  plan: Plan
  action: string
  day: number
}

export default function WorkoutPlans() {
  const [plans, setPlans] = useState<Plan[]>([])
  const [status, setStatus] = useState('Loading plans…')
  const [search, setSearch] = useSearchParams()
  const level = search.get('level') || 'All'
  const [selection, setSelection] = useState<PlanSelection | null>(null)

  useEffect(() => {
    async function load() {
      try {
        setPlans(await getPlans())
        setStatus('')
      } catch {
        setStatus('Could not load plans. Please try again later.')
      }
    }
    load()
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [level])

  const visiblePlans = plans.filter((plan) => level === 'All' || plan.level === level)
  const message = status || (visiblePlans.length === 0 ? 'No plans available.' : '')

  function selectLevel(tier: string) {
    setSearch(tier === 'All' ? {} : { level: tier })
  }

  function openPlan(plan: Plan, action: string) {
    setSelection({ plan, action, day: 0 })
  }

  function openDay(plan: Plan, day: number) {
    setSelection({ plan, action: 'day', day })
  }

  return (
    <div className="fitness w-full bg-surface text-on-surface antialiased min-h-screen">
      <title>Workout Plans | FitLife</title>
      <div className="flex flex-col w-full">
        <PlanHeader level={level} onSelect={selectLevel} />
        <div className="w-full max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter-lg pb-16">
          <div id="plans" className="text-center" role="status">
            {message}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {visiblePlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} onOpen={openPlan} />
            ))}
          </div>
        </div>
        <WeeklySchedule plans={plans} onSelectDay={openDay} />
        <PlanResources />
      </div>
      {selection && (
        <PlanDialog
          plan={selection.plan}
          action={selection.action}
          initialDay={selection.day}
          onClose={() => setSelection(null)}
        />
      )}
    </div>
  )
}
