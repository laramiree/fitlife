import Icon from '../../../components/ui/Icon'
import type { PlateSegment } from '../../types/nutrition'
import PlateDiagram from './PlateDiagram'
import PlateBreakdownCard from './PlateBreakdownCard'
export default function BalancedPlate({ segments }: { segments: PlateSegment[] }) {
  return (
    <section
      id="balanced-plate"
      className="w-full max-w-[1280px] mx-auto px-gutter-sm md:px-gutter-lg py-margin-lg flex flex-col gap-space-xl scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <span className="text-label-md uppercase tracking-wider text-primary font-bold">
            Gold Standard Architecture
          </span>
          <h2 className="text-headline-lg-mobile min-[380px]:text-headline-lg font-bold text-on-surface">
            The Healthy Plate Division Framework
          </h2>
          <p className="text-body-md text-secondary">
            The golden ratio calibrated by our sports dietitians to ensure sustained glucose stability,
            maximal protein synthesis, and cellular repair.
          </p>
        </div>
        <div className="flex items-center gap-space-sm bg-surface-container-low px-gutter-sm py-space-xs rounded-full self-start md:self-auto">
          <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse" />
          <span className="text-label-lg text-on-surface">Active Metabolic Ratio</span>
        </div>
      </div>

      <div className="w-full bg-surface-container-lowest rounded-lg p-space-md md:p-space-xl shadow-md flex flex-col lg:flex-row items-center gap-space-xl relative overflow-hidden">
        <PlateDiagram segments={segments} />
        <div className="w-full lg:w-1/2 flex flex-col gap-space-md">
          {segments.map((segment) => (
            <PlateBreakdownCard key={segment.id} segment={segment} />
          ))}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-space-xs">
            <div className="p-space-sm bg-surface flex items-start gap-space-xs">
              <Icon name="water_drop" className="text-primary-container text-headline-sm!" />
              <div className="flex flex-col">
                <span className="text-label-lg text-on-surface">Liquid Baseline: Water</span>
                <span className="text-body-sm text-secondary">
                  Zero-calorie pure water or green tea as standard beverage.
                </span>
              </div>
            </div>
            <div className="p-space-sm bg-surface flex items-start gap-space-xs">
              <Icon name="eco" className="text-tertiary-container text-headline-sm!" />
              <div className="flex flex-col">
                <span className="text-label-lg text-on-surface">Oils &amp; Essential Fats</span>
                <span className="text-body-sm text-secondary">
                  1-2 tbsp extra virgin olive oil, avocado or crushed walnuts.
                </span>
              </div>
            </div>
          </div>

          <div className="mt-space-xs p-space-md bg-inverse-surface text-on-primary flex items-start gap-space-md">
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-primary-container/20 flex items-center justify-center">
              <Icon name="person" className="text-primary-container text-headline-sm!" />
            </div>
            <div className="flex flex-col gap-space-xs">
              <p className="text-body-sm text-secondary-fixed-dim italic">
                "Structuring meals with this geometry triggers a balanced thermic effect of food (TEF) and
                smooths insulin secretion, preventing midday mental lethargy and curbing hyperpalatable
                cravings."
              </p>
              <span className="text-label-md text-primary-fixed">
                Dr. Aris Vane, Ph.D., Clinical Sports Nutritionist
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
