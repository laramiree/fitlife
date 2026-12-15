import type { PlateSegment } from '../../types/nutrition'

type Props = {
  segment: PlateSegment
}

function tagClassFor(id: string): string {
  if (id === 'protein') return 'bg-inverse-surface text-on-primary'
  if (id === 'carbs') return 'bg-tertiary-container/30 text-on-tertiary-container'
  return 'bg-primary-container/20 text-on-primary-container'
}

function PlateBreakdownCard({ segment }: Props) {
  return (
    <div className="p-space-md bg-surface-container-low flex flex-col gap-space-xs">
      <div className="flex items-center justify-between gap-1">
        <span className="text-headline-sm font-bold text-on-surface">{segment.title}</span>
        <span
          className={`px-space-sm py-space-xs rounded-full text-label-md ${tagClassFor(segment.id)}`}
        >
          {segment.tag}
        </span>
      </div>
      <p className="text-body-sm text-secondary">{segment.description}</p>
    </div>
  )
}

export default PlateBreakdownCard
