import Icon from '../../../components/ui/Icon'
import ProtocolCard from './ProtocolCard'
import type { DrinkProtocol } from '../../types/nutrition'
export default function Protocols({ protocols }: { protocols: DrinkProtocol[] }) {
  return (
    <section className="w-full max-w-[1280px] mx-auto px-gutter-sm min-[380px]:px-gutter-lg pb-margin-lg">
      <div className="bg-surface-container-low rounded-lg p-space-lg lg:p-margin-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-lg text-label-lg text-primary uppercase tracking-wider flex items-center gap-space-xs">
              <Icon name="biotech" className="text-[18px]!" />
              FitLife Science Hub
            </span>
            <h2 className="font-headline-lg text-headline-lg-mobile min-[380px]:text-headline-lg text-on-surface">
              Extraction &amp; Storage Protocols
            </h2>
          </div>
          <div className="flex items-center gap-space-xs">
            <span className="px-space-md py-space-xs rounded-full bg-surface-container font-label-md text-label-md text-secondary">
              Updated for 2025 Standards
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {protocols.map((protocol) => (
            <ProtocolCard key={protocol.id} protocol={protocol} />
          ))}
        </div>
      </div>
    </section>
  )
}
