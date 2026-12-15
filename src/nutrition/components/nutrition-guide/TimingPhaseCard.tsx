import type { TimingPhase } from '../../types/nutrition'
import Icon from '../../../components/ui/Icon'

type Props = {
  phase: TimingPhase
}

function TimingPhaseCard({ phase }: Props) {
  const badgeClass = phase.order % 2 === 1 ? 'bg-primary-container' : 'bg-inverse-surface'

  return (
    <div className="bg-surface-container-lowest rounded-lg p-space-md md:p-space-lg shadow-xs flex flex-col gap-space-md relative overflow-hidden">
      <div className="flex items-center justify-between">
        <span
          className={`w-8 h-8 rounded-full ${badgeClass} text-on-primary text-label-lg flex items-center justify-center font-bold`}
        >
          {phase.order}
        </span>
        <span className="text-label-md text-secondary font-semibold">{phase.window}</span>
      </div>

      <div className="flex flex-col gap-space-xs">
        <h4 className="text-headline-sm font-bold text-on-surface">{phase.title}</h4>
        <span
          className={`${phase.id === 'phase-periworkout' ? 'text-label-lg' : 'text-label-md font-semibold'} ${phase.focusClass}`}
        >
          {phase.focus}
        </span>
        <p className="text-body-sm text-secondary">{phase.description}</p>
      </div>

      <div className="mt-auto pt-space-sm flex items-center gap-space-xs text-secondary text-body-sm">
        <Icon name="check_circle" className="nutrition-filled text-primary-container text-body-md!" />
        <span>{phase.example}</span>
      </div>
    </div>
  )
}

export default TimingPhaseCard
