import { WeekSummary } from "../../types";

type Props = {
  summary: WeekSummary;
};

function formatBudget(offset: number): string {
  if (offset === 0) return "On daily budget";

  const amount = offset < 0 ? -offset : offset;
  return offset < 0 ? `${amount} kcal under budget` : `${amount} kcal over budget`;
}

function MacroTargetBar({ summary }: Props) {
  const kcal = summary.targets.find((target) => target.id === "kcal");
  const otherTargets = summary.targets.filter((target) => target.id !== "kcal");

  return (
    <div className="xl:col-span-7 bg-surface-container-low rounded-lg p-space-md flex flex-col justify-between gap-space-sm">
      <div className="flex flex-wrap items-center justify-between gap-space-xs">
        <div className="flex flex-wrap items-center gap-space-xs">
          <span className="text-label-lg text-on-surface">Daily Metabolic Target</span>
          <span className="bg-primary-container/20 text-on-primary-container text-label-md px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse" />
            {summary.matchedPercent}% Matched
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-space-md text-body-sm text-secondary">
          {kcal && (
            <span className="text-on-surface text-label-lg">
              <strong className="text-headline-sm text-primary">
                {kcal.current}
              </strong>{" "}
              / {kcal.target} {kcal.unit}
            </span>
          )}

          {otherTargets.map((target) => (
            <span key={target.id}>
              {target.label}:{" "}
              <strong className="text-on-surface">
                {target.current}
                {target.unit}
              </strong>{" "}
              / {target.target}
              {target.unit}
            </span>
          ))}
        </div>
      </div>

      <div className="w-full bg-surface-container-high h-3 rounded-full overflow-hidden flex">
        {summary.macroSplit.map((split) => (
          <div
            key={split.id}
            className={`${split.colorClass} h-full transition-all duration-500`}
            style={{ width: `${split.percent}%` }}
            title={`${split.label} ${split.percent}%`}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-space-xs text-[11px] font-semibold text-secondary">
        <div className="flex flex-wrap items-center gap-space-md">
          {summary.macroSplit.map((split) => (
            <div key={split.id} className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${split.colorClass}`} />
              <span>
                {split.label} ({split.percent}%)
              </span>
            </div>
          ))}
        </div>

        <span className="text-on-surface font-semibold">{formatBudget(summary.budgetOffset)}</span>
      </div>
    </div>
  );
}

export default MacroTargetBar;
