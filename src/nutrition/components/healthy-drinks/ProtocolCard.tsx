import type { DrinkProtocol } from '../../types/nutrition'
import Icon from '../../../components/ui/Icon'

type Props = {
  protocol: DrinkProtocol
}

function ProtocolCard({ protocol }: Props) {
  return (
    <div className="bg-surface-container-lowest p-space-lg shadow-xs flex flex-col gap-space-sm">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
        <Icon name={protocol.icon} />
      </div>

      <h4 className="text-headline-sm font-bold text-on-surface">{protocol.title}</h4>

      <p className="text-body-sm text-secondary leading-relaxed">{protocol.description}</p>

      <div className="mt-auto pt-space-sm text-primary text-label-md flex items-center gap-1">
        <Icon name="check" className="text-[16px]!" />
        {protocol.note}
      </div>
    </div>
  )
}

export default ProtocolCard
