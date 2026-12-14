import type { PlateSegment } from '../../types/nutrition'
import Icon from '../../../components/ui/Icon'

export default function PlateDiagram({ segments }: { segments: PlateSegment[] }) {
  return (
    <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative">
      <div className="relative aspect-square w-full max-w-72 sm:max-w-80 md:max-w-96 rounded-full shadow-lg bg-white p-space-sm grid place-items-center">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100" aria-label="Healthy plate portions">
          {segments.map((segment, index) => {
            const start = segments.slice(0, index).reduce((sum, item) => sum + item.percent, 0)
            return (
              <circle
                key={segment.id}
                className="hover:opacity-90"
                cx="50"
                cy="50"
                r="40"
                fill="none"
                pathLength="100"
                strokeWidth="18"
                stroke={segment.color}
                strokeDasharray={segment.percent + ' 100'}
                strokeDashoffset={-start}
              >
                <title>{segment.title}</title>
              </circle>
            )
          })}
        </svg>
        <div className="absolute size-28 sm:size-32 md:size-36 rounded-full bg-surface shadow-xs flex flex-col items-center justify-center text-center p-space-xs">
          <Icon name="restaurant" className="nutrition-filled text-primary text-headline-sm!" />
          <span className="text-label-lg font-bold">100% Whole</span>
          <span className="text-body-sm text-secondary leading-tight">Nutrient Dense</span>
        </div>
      </div>
      <div className="mt-space-lg flex flex-wrap justify-center gap-space-md">
        {segments.map((segment) => (
          <div key={segment.id} className="flex items-center gap-space-xs">
            <span className={'size-3.5 rounded-full ' + segment.legendClass} />
            <span className="text-label-md">
              {segment.percent}% {segment.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
