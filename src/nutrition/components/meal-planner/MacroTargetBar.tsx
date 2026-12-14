import type { Macros } from '../../types/nutrition'
function formatBudget(offset: number): string {
  if (offset === 0) return 'On daily budget'

  const amount = offset < 0 ? -offset : offset
  return offset < 0 ? `${amount} kcal under budget` : `${amount} kcal over budget`
}

function MacroTargetBar({ totals, targets }: { totals: Macros; targets: Macros }) {
  const otherTargets = [
    { label: 'P', current: totals.protein, target: targets.protein },
    { label: 'C', current: totals.carbs, target: targets.carbs },
    { label: 'F', current: totals.fats, target: targets.fats },
  ]
  const energy = totals.protein * 4 + totals.carbs * 4 + totals.fats * 9
  const protein = energy ? Math.round((totals.protein * 400) / energy) : 0
  const carbs = energy ? Math.round((totals.carbs * 400) / energy) : 0
  const macroSplit = [
    {
      label: 'Protein',
      percent: protein,
      colorClass: 'bg-primary-container',
    },
    {
      label: 'Carbs',
      percent: carbs,
      colorClass: 'bg-tertiary-container',
    },
    {
      label: 'Fats',
      percent: energy ? 100 - protein - carbs : 0,
      colorClass: 'bg-secondary',
    },
  ]
  const offset = totals.kcal - targets.kcal
  const matched = Math.max(0, 100 - Math.round((Math.abs(offset) * 100) / targets.kcal))
  return (
    <div className="xl:col-span-7 bg-surface-container-low rounded-lg p-space-md flex flex-col justify-between gap-space-sm">
      <div className="flex flex-wrap items-center justify-between gap-space-xs">
        <div className="flex flex-wrap items-center gap-space-xs">
          <span className="text-label-lg text-on-surface">Daily Metabolic Target</span>
          <span className="bg-primary-container/20 text-on-primary-container text-label-md px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse" />
            {matched}% Matched
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-space-md text-body-sm text-secondary">
          <span className="text-on-surface text-body-sm">
            <strong className="text-primary text-body-sm font-bold">
              {totals.kcal.toLocaleString('en-US')}
            </strong>{' '}
            / {targets.kcal.toLocaleString('en-US')} kcal
          </span>

          {otherTargets.map((target) => (
            <span key={target.label}>
              {target.label}: <strong className="text-on-surface">{target.current}g</strong> / {target.target}
              g
            </span>
          ))}
        </div>
      </div>

      <div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden flex">
        {macroSplit.map((split) => (
          <div
            key={split.label}
            className={`${split.colorClass} h-full transition-all duration-500`}
            style={{ width: `${split.percent}%` }}
            title={`${split.label} ${split.percent}%`}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-space-xs text-[11px] text-secondary">
        {macroSplit.map((split) => (
          <div key={split.label} className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${split.colorClass}`} />
            <span>
              {split.label} ({split.percent}%)
            </span>
          </div>
        ))}
        <span className="text-on-surface font-semibold">{formatBudget(offset)}</span>
      </div>
    </div>
  )
}

export default MacroTargetBar
