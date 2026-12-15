import Icon from '../../components/ui/Icon'
import { paths } from '../../components/layout/navigation'
import { Link } from 'react-router-dom'

export function RecipesBanner() {
  return (
    <section className="max-w-7xl mx-auto w-full px-margin sm:px-gutter-lg mb-20">
      <div className="relative bg-linear-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-3xl p-space-lg sm:p-space-xl overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-space-lg">
        <div className="absolute right-0 top-0 w-80 h-80 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col gap-space-xs text-center md:text-left max-w-xl">
          <div className="inline-flex items-center justify-center md:justify-start gap-2 text-primary-fixed text-label-md uppercase tracking-wider">
            <Icon name="skillet" className="text-body-md! filled" />
            <span>From Grocery Cart to Kitchen Counter</span>
          </div>
          <h2 className="text-headline-lg text-white font-bold tracking-tight">
            Ready to Cook With Whole Foods?
          </h2>
          <p className="text-body-md text-inverse-on-surface/80">
            Transform these nutrient-dense staples into mouthwatering, chef-curated meals. Every recipe
            contains verified macro distributions, preparation timelines, and dietary tags.
          </p>
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row items-center gap-space-sm flex-shrink-0">
          <Link
            className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary-fixed-dim text-white text-label-lg px-5 sm:px-8 text-center py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            to={paths.recipes}
          >
            <span>Browse Healthy Recipes</span>
            <Icon name="arrow_forward" className="text-body-lg!" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function PlannerBanner() {
  return (
    <section className="w-full max-w-7xl mx-auto px-gutter-lg pb-space-xl">
      <div className="relative rounded-3xl bg-inverse-surface overflow-hidden shadow-2xl p-space-lg lg:p-space-xl">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary-container/20 blur-3xl pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-40 h-40 rounded-full bg-tertiary/20 blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-space-lg">
          <div className="max-w-xl flex flex-col gap-space-xs text-center lg:text-left">
            <div className="inline-flex items-center gap-1 self-center lg:self-start text-primary-fixed text-label-md uppercase tracking-wider">
              <Icon name="calendar_month" className="text-body-sm!" /> Smart Automation
            </div>
            <h2 className="text-headline-lg text-white tracking-tight">
              Plan Your Week with FitLife Meal Planner
            </h2>
            <p className="text-body-md text-inverse-on-surface/80">
              Automatically balance calories, macro splits, and grocery lists to match your metabolic goals
              and training timetable seamlessly.
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-space-md pt-space-xs text-inverse-on-surface/70 text-label-md">
              <span className="flex items-center gap-1">
                <Icon name="check_circle" className="text-primary-fixed text-body-sm!" /> Instant Grocery
                Lists
              </span>
              <span className="flex items-center gap-1">
                <Icon name="check_circle" className="text-primary-fixed text-body-sm!" /> Automated Macro
                Tracking
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-space-sm w-full lg:w-auto shrink-0 justify-center">
            <Link
              className="w-full sm:w-auto px-space-xl py-space-md rounded-full bg-primary-container hover:bg-primary-fixed-dim text-white text-label-lg shadow-lg hover:shadow-xl transition-all duration-200 text-center flex items-center justify-center gap-space-xs"
              to={paths.planner}
            >
              <span>Generate Custom Meal Plan</span>
              <Icon name="auto_awesome" className="text-body-md!" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
