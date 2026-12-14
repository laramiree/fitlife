import { PlateSegment } from "../../types";

type Props = {
  segments: PlateSegment[];
};

function PlateDiagram({ segments }: Props) {
  return (
    <div className="w-full max-w-md flex flex-col gap-space-lg">
      <div className="flex items-center gap-space-xs">
        <span className="text-label-lg text-on-surface font-bold">100% Whole Plate</span>
        <span className="text-body-sm text-secondary">— Nutrient Dense</span>
      </div>

      {segments.map((segment) => (
        <div key={segment.id} className="flex flex-col gap-space-xs">
          <span className="text-label-lg text-on-surface font-bold">{segment.title}</span>
          <div className="w-full h-4 rounded-full bg-surface-container">
            <div
              className={`h-4 rounded-full ${segment.legendClass}`}
              style={{ width: `${segment.percent}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default PlateDiagram;
