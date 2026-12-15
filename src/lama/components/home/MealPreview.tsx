import type { HomeProgress } from '../../hooks/useHomeProgress'
import { useState } from 'react'
import Dialog from '../Dialog'
import Icon from '../../../components/ui/Icon'
import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'

const meals = [
  { label: 'Breakfast', icon: 'breakfast_dining', color: 'text-primary-fixed', name: 'Berry Protein Bowl' },
  { label: 'Lunch', icon: 'lunch_dining', color: 'text-primary-fixed', name: 'Salmon Quinoa Bowl' },
  {
    label: 'Healthy Drink',
    icon: 'local_drink',
    color: 'text-tertiary-fixed-dim',
    name: 'Green Matcha Boost',
  },
  { label: 'Dinner', icon: 'dinner_dining', color: 'text-secondary-fixed-dim', name: 'Lemon Herb Chicken' },
]
export default function MealPreview({ progress }: { progress: HomeProgress }) {
  const [open, setOpen] = useState(false)
  const { water, setWater, moved, setMoved } = progress
  return (
    <section className="w-full bg-surface-container-low py-space-xl" id="tracker">
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5">
        <div className="bg-linear-to-r from-inverse-surface via-[#132338] to-inverse-surface rounded-3xl p-space-xl max-[389px]:p-6 text-inverse-on-surface shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary-container/20 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center relative z-10">
            <div className="lg:col-span-7 flex flex-col items-start gap-space-sm">
              <div className="inline-flex items-center gap-2 px-margin py-space-xs rounded-full bg-primary-container/20 text-primary-fixed text-label-md font-bold">
                <Icon name="calendar_today" className="text-sm! filled" /> <span>MEAL PLANNER</span>
              </div>
              <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-inverse-on-surface font-extrabold tracking-tight mt-1">
                Plan Your Weekly Meals &amp; Macros
              </h2>
              <p className="text-body-md text-inverse-on-surface/80 max-w-xl">
                Organize balanced breakfasts, lunches, dinners, and healthy drinks for the entire week. Stay
                consistent with macro targets and smart nutrition.
              </p>
              <div className="grid grid-cols-2 max-[389px]:grid-cols-1 gap-space-sm w-full max-w-lg pt-space-xs">
                <div className="bg-white/5 p-space-sm rounded-2xl border border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <span className="text-xs text-inverse-on-surface/70">Daily Calories</span>
                    <span className="text-xs font-bold text-primary-fixed">98%</span>
                  </div>
                  <p className="text-sm font-bold text-inverse-on-surface">
                    2,150 <span className="text-xs font-normal text-inverse-on-surface/60">/ 2,200 kcal</span>
                  </p>
                  <div className="w-full bg-white/10 rounded-full h-1.5 mt-2 overflow-hidden">
                    <div className="bg-primary-container h-full rounded-full w-[98%]"></div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  aria-label="Open daily check-in"
                  title="Log water and movement"
                  className="bg-white/5 p-space-sm rounded-2xl border border-white/10 hover:bg-white/10 text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <span className="text-xs text-inverse-on-surface/70">Hydration &amp; Drinks</span>
                    <span className="text-xs font-bold text-tertiary-fixed-dim">80%</span>
                  </div>
                  <p className="text-sm font-bold text-inverse-on-surface">
                    2.4L <span className="text-xs font-normal text-inverse-on-surface/60">/ 3.0L Water</span>
                  </p>
                  <div className="w-full bg-white/10 rounded-full h-1.5 mt-2 overflow-hidden">
                    <div className="bg-tertiary-container h-full rounded-full w-[80%]"></div>
                  </div>
                </button>
                <div className="bg-white/5 p-space-sm rounded-2xl border border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <span className="text-xs text-inverse-on-surface/70">Protein Target</span>
                    <span className="text-xs font-bold text-primary-fixed">91%</span>
                  </div>
                  <p className="text-sm font-bold text-inverse-on-surface">
                    145g <span className="text-xs font-normal text-inverse-on-surface/60">/ 160g Daily</span>
                  </p>
                  <div className="w-full bg-white/10 rounded-full h-1.5 mt-2 overflow-hidden">
                    <div className="bg-primary-container h-full rounded-full w-[91%]"></div>
                  </div>
                </div>
                <div className="bg-white/5 p-space-sm rounded-2xl border border-white/10 flex flex-col justify-center">
                  <div className="flex items-center gap-1.5 text-primary-fixed mb-1">
                    <Icon name="restaurant_menu" className="text-sm! filled" />
                    <span className="text-xs font-bold">Weekly Prep</span>
                  </div>
                  <p className="text-sm font-bold text-inverse-on-surface">7-Day Balanced Plan</p>
                </div>
              </div>
              <div className="pt-space-md">
                <Link
                  className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary-fixed text-on-primary-container text-label-lg px-8 py-3.5 rounded-full shadow-lg transition-all duration-200"
                  to={paths.planner}
                >
                  <span>Open Meal Planner</span> <Icon name="arrow_forward" className="text-base!" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-xl rounded-2xl p-space-lg flex flex-col gap-space-md border border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-label-lg text-inverse-on-surface/80 font-bold uppercase">
                  Today's Nutrition Plan
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary-container/20 text-primary-fixed text-xs font-bold flex items-center gap-1">
                  <Icon name="verified" className="text-xs! filled" /> Balanced Macros
                </span>
              </div>
              <div className="space-y-space-xs bg-white/5 p-space-md rounded-2xl backdrop-blur-sm">
                {meals.map((meal) => (
                  <div
                    key={meal.label}
                    className="flex flex-wrap items-center justify-between gap-1 text-body-sm py-1 border-b border-white/10 last:border-0"
                  >
                    <span className="text-inverse-on-surface/70 flex items-center gap-2">
                      <Icon name={meal.icon} className={'text-base! ' + meal.color} />
                      {meal.label}
                    </span>
                    <span className="font-semibold text-inverse-on-surface">{meal.name}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1 text-body-sm text-inverse-on-surface/70 pt-space-xs">
                <span className="flex items-center gap-1">
                  <Icon name="check_circle" className="text-sm! text-primary-container" /> Target Met: Daily
                  Nutrition
                </span>
                <span className="font-bold text-primary-fixed">145g Protein</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {open && (
        <Dialog title="Today’s small wins" onClose={() => setOpen(false)}>
          <p role="status">
            {water} {water === 1 ? 'glass' : 'glasses'} logged
          </p>
          <button
            className="rounded-full bg-primary-container py-3 font-semibold"
            onClick={() => setWater(water + 1)}
          >
            +1 glass
          </button>
          <label>
            <input type="checkbox" checked={moved} onChange={(e) => setMoved(e.target.checked)} /> I made time
            to move today.
          </label>
          <button
            className="text-primary underline"
            onClick={() => {
              setWater(0)
              setMoved(false)
            }}
          >
            Reset check-in
          </button>
        </Dialog>
      )}
    </section>
  )
}
