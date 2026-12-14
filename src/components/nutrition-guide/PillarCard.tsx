import { Pillar } from "../../types";
import Icon from "../ui/Icon";

type Props = {
  pillar: Pillar;
};

function PillarCard({ pillar }: Props) {
  const badge = `Pillar 0${pillar.order}`;

  return (
    <div
      id={pillar.id}
      className="bg-surface-container-lowest rounded-lg p-space-lg shadow-card flex flex-col justify-between hover:shadow-float transition-shadow scroll-mt-24"
    >
      <div className="flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center ${pillar.iconClass}`}
          >
            <Icon name={pillar.icon} className="text-headline-sm" />
          </div>
          <span className="px-space-sm py-space-xs rounded-full bg-surface text-label-md text-secondary font-semibold">
            {badge}
          </span>
        </div>

        <div className="flex flex-col gap-space-xs">
          <h3 className="text-headline-md font-bold text-on-surface">{pillar.title}</h3>
          <span className={`text-label-lg ${pillar.subtitleClass}`}>{pillar.subtitle}</span>
          <p className="text-body-sm text-secondary">{pillar.description}</p>
        </div>
      </div>

      <div className="flex flex-col gap-space-sm pt-space-lg">
        <div className="p-space-sm rounded-2xl bg-surface-container-low flex flex-col">
          <span className="text-label-md uppercase text-secondary font-bold">
            {pillar.metricLabel}
          </span>
          <span className="text-headline-sm font-bold text-on-surface">
            {pillar.metricValue}{" "}
            <span className="text-body-sm font-normal text-secondary">{pillar.metricNote}</span>
          </span>
        </div>

        <div className="flex flex-col gap-space-xs">
          <span className="text-label-md uppercase text-secondary font-semibold">
            {pillar.sourcesLabel}
          </span>
          <p className="text-body-sm text-on-surface font-medium">{pillar.sources}</p>
        </div>
      </div>
    </div>
  );
}

export default PillarCard;
