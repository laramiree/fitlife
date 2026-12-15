import type { MealSlotRow } from '../../types/nutrition'
import Icon from '../../../components/ui/Icon'

type Props = {
  rows: MealSlotRow[]
  dayHeadings: string[]
  range: string
  selected: number
  onSelect: (index: number) => void
}

function WeeklyMasterplan({ rows, dayHeadings, range, selected, onSelect }: Props) {
  return (
    <div className="bg-surface-container-lowest rounded-lg p-space-lg shadow-xs flex flex-col gap-space-md overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div className="flex items-center gap-space-xs">
          <Icon name="view_week" className="text-primary text-[22px]!" />
          <div>
            <h3 className="text-headline-sm text-on-surface font-bold">7-Day Macro Masterplan</h3>
            <p className="text-body-sm text-secondary">
              High-level visual scan across all meal slots for {range}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-space-sm">
          <span className="flex items-center gap-1 text-label-md text-secondary">
            <span className="w-2 h-2 rounded-full bg-primary-container" /> Balanced
          </span>
          <span className="flex items-center gap-1 text-label-md text-secondary">
            <span className="w-2 h-2 rounded-full bg-tertiary-container" /> Carb Emphasis
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto pb-space-sm no-scrollbar">
        <div className="min-w-[760px] flex flex-col gap-space-xs">
          <div className="grid grid-cols-8 gap-space-xs text-label-md text-secondary bg-surface-container-low p-space-xs rounded-lg text-center items-center">
            <span className="text-left font-semibold text-on-surface pl-2">Slot</span>
            {dayHeadings.map((heading, index) => (
              <button
                onClick={() => onSelect(index)}
                key={heading}
                className={index === selected ? 'font-bold text-on-surface' : ''}
              >
                {heading}
              </button>
            ))}
          </div>

          {rows.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-8 gap-space-xs p-space-xs bg-surface-container-lowest hover:bg-surface-container-low rounded-lg transition-colors items-center text-center"
            >
              <span className="text-label-md text-on-surface font-semibold text-left pl-2 flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${row.colorClass}`} /> {row.slot}
              </span>

              {row.meals.map((meal, index) => (
                <button
                  onClick={() => onSelect(index)}
                  title={meal || 'Empty slot'}
                  key={`${row.id}-${index}`}
                  className={`bg-surface-container p-1.5 rounded-lg text-left truncate text-[11px] font-semibold text-secondary border-l-2 ${row.borderClass}`}
                >
                  {meal || '—'}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WeeklyMasterplan
