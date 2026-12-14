import type { PlannerDay } from '../../types/nutrition'
import Icon from '../../../components/ui/Icon'

type Props = {
  days: PlannerDay[]
  selectedIndex: number
  onSelect: (index: number) => void
}

function DayTabs({ days, selectedIndex, onSelect }: Props) {
  return (
    <div className="flex flex-col gap-space-sm">
      <div className="flex flex-wrap items-center justify-between gap-space-sm">
        <h2 className="text-headline-sm text-on-surface">Select Schedule Day</h2>
        <span className="text-label-md text-secondary">Synchronized with FitLife App</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-space-sm">
        {days.map((day, index) => {
          const active = index === selectedIndex

          return (
            <button
              key={day.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(index)}
              className={`rounded-lg p-3 xl:p-space-md flex flex-col items-start gap-space-xs transition-all relative overflow-hidden ${
                active
                  ? 'bg-inverse-surface text-on-primary shadow-md'
                  : 'bg-surface-container-lowest text-on-surface shadow-xs hover:bg-surface-container-low'
              }`}
            >
              <div className="w-full flex items-center justify-between gap-space-xs">
                <span className={`text-label-md ${active ? 'text-secondary-fixed-dim' : 'text-secondary'}`}>
                  {day.label}
                </span>
                <Icon
                  name={day.completed ? 'check_circle' : 'radio_button_unchecked'}
                  className={`text-[18px]! ${active ? 'text-primary-fixed' : 'text-secondary/40'}`}
                />
              </div>

              <span className="text-headline-sm font-bold">{day.date}</span>

              <div
                className={`mt-space-xs text-label-md px-1 py-0.5 rounded-full w-full text-center ${
                  active
                    ? 'bg-primary-container/20 text-primary-fixed'
                    : 'bg-surface-container text-secondary'
                }`}
              >
                {day.kcal.toLocaleString('en-US')} kcal · {day.protein}g P
              </div>

              {active && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-container" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DayTabs
