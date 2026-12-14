import { useState } from "react";

import { WeekSummary } from "../../types";
import { generateSmartPlan } from "../../services/mealPlannerService";
import Icon from "../ui/Icon";
import MacroTargetBar from "./MacroTargetBar";

type Props = {
  summary: WeekSummary;
  onGenerateGrocery: () => void;
  onClearWeek: () => void;
};

type PlanState = "idle" | "busy" | "done";

const PLAN_LABELS = {
  idle: { icon: "auto_awesome", text: "Generate Smart Plan" },
  busy: { icon: "sync", text: "Optimizing Macros..." },
  done: { icon: "done", text: "Plan Synchronized!" },
};

function PlannerToolbar({ summary, onGenerateGrocery, onClearWeek }: Props) {
  const [planState, setPlanState] = useState<PlanState>("idle");

  async function handleSmartPlan() {
    setPlanState("busy");
    await generateSmartPlan();
    setPlanState("done");
    window.setTimeout(() => setPlanState("idle"), 1600);
  }

  const plan = PLAN_LABELS[planState];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg pt-space-md border-t border-surface-container">
      <div className="xl:col-span-5 flex flex-wrap items-center gap-space-sm">
        <button
          type="button"
          onClick={handleSmartPlan}
          disabled={planState === "busy"}
          className="bg-primary-container text-on-primary text-label-lg rounded-full px-space-md py-space-sm flex items-center gap-space-xs hover:brightness-110 active:scale-95 transition-all shadow-sm"
        >
          <Icon
            name={plan.icon}
            className={`text-[18px] ${planState === "busy" ? "animate-spin" : ""}`}
          />
          <span>{plan.text}</span>
        </button>

        <button
          type="button"
          onClick={onGenerateGrocery}
          className="bg-inverse-surface text-on-primary text-label-lg rounded-full px-space-md py-space-sm flex items-center gap-space-xs hover:brightness-125 active:scale-95 transition-all shadow-sm"
        >
          <Icon name="shopping_cart_checkout" className="text-[18px]" />
          <span>Auto-Generate Grocery List</span>
        </button>

        <button
          type="button"
          onClick={onClearWeek}
          className="bg-surface-container-low text-secondary text-label-lg rounded-full px-space-md py-space-sm flex items-center gap-space-xs hover:text-error hover:bg-error-container/40 transition-colors"
        >
          <Icon name="refresh" className="text-[18px]" />
          <span>Clear Week</span>
        </button>
      </div>

      <MacroTargetBar summary={summary} />
    </div>
  );
}

export default PlannerToolbar;
