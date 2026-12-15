import type { ReactNode } from 'react'

import Icon from '../../../components/ui/Icon'

type Props = {
  range: string
  onPreviousWeek: () => void
  onNextWeek: () => void
  children?: ReactNode
}

function PlannerHeader({ range, onPreviousWeek, onNextWeek, children }: Props) {
  return (
    <div className="bg-surface-container-lowest rounded-lg p-space-lg shadow-xs flex flex-col gap-space-lg relative overflow-hidden">
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center gap-space-sm">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-container/15 text-primary">
              <Icon name="calendar_month" className="text-[20px]!" />
            </span>
            <span className="text-label-md text-primary tracking-wider uppercase">Metabolic Planner</span>
          </div>

          <h1 className="text-headline-lg-mobile min-[380px]:text-headline-lg text-on-surface tracking-tight">
            Weekly Meal Planner &amp; Macro Tracker
          </h1>

          <p className="text-body-md text-secondary max-w-2xl">
            Effortlessly schedule your breakfasts, lunches, dinners, and recovery snacks to stay aligned with
            your daily metabolic goals.
          </p>
        </div>

        <div className="flex max-w-full items-center justify-between gap-1 text-center bg-surface-container-low p-space-xs rounded-full self-start lg:self-center">
          <button
            type="button"
            aria-label="Previous Week"
            onClick={onPreviousWeek}
            className="shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-lowest transition-colors"
          >
            <Icon name="chevron_left" className="text-[20px]!" />
          </button>

          <div className="flex items-center gap-space-xs px-space-sm">
            <Icon name="event_note" className="text-primary text-[18px]!" />
            <span className="text-label-lg text-on-surface">
              <span className="hidden xl:inline">Current </span>Week: {range}
            </span>
          </div>

          <button
            type="button"
            aria-label="Next Week"
            onClick={onNextWeek}
            className="shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-lowest transition-colors"
          >
            <Icon name="chevron_right" className="text-[20px]!" />
          </button>
        </div>
      </div>

      {children}
    </div>
  )
}

export default PlannerHeader
