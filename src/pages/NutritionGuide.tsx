import {
  useGuidePhotos,
  usePillars,
  usePlateSegments,
  useTimingPhases,
} from "../hooks/useNutritionData";
import Icon from "../components/ui/Icon";
import GuideHero from "../components/nutrition-guide/GuideHero";
import PlateDiagram from "../components/nutrition-guide/PlateDiagram";
import PlateBreakdownCard from "../components/nutrition-guide/PlateBreakdownCard";
import PhotoStrip from "../components/nutrition-guide/PhotoStrip";
import PillarCard from "../components/nutrition-guide/PillarCard";
import TimingPhaseCard from "../components/nutrition-guide/TimingPhaseCard";
import GuideCta from "../components/nutrition-guide/GuideCta";

function NutritionGuide() {
  const segmentsQuery = usePlateSegments();
  const pillarsQuery = usePillars();
  const phasesQuery = useTimingPhases();
  const photosQuery = useGuidePhotos();

  return (
    <div className="flex flex-col w-full">
      <GuideHero />

      <section
        id="balanced-plate"
        className="w-full max-w-[1280px] mx-auto px-gutter-sm md:px-gutter-lg py-margin-lg flex flex-col gap-space-xl scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs max-w-2xl">
            <span className="text-label-md uppercase tracking-wider text-primary font-bold">
              Gold Standard Architecture
            </span>
            <h2 className="text-headline-lg font-bold text-on-surface">
              The Healthy Plate Division Framework
            </h2>
            <p className="text-body-md text-secondary">
              The golden ratio calibrated by our sports dietitians to ensure sustained glucose
              stability, maximal protein synthesis, and cellular repair.
            </p>
          </div>
          <div className="flex items-center gap-space-sm bg-surface-container-low px-gutter-sm py-space-xs rounded-full self-start md:self-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse" />
            <span className="text-label-lg text-on-surface">Active Metabolic Ratio</span>
          </div>
        </div>

        <div className="w-full bg-surface-container-lowest rounded-lg p-space-md md:p-space-xl shadow-float flex flex-col lg:flex-row items-center gap-space-xl relative overflow-hidden">
          <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative">
            {segmentsQuery.loading && (
              <div className="flex flex-col items-center gap-space-md">
                <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-surface-container animate-pulse" />
                <div className="h-4 w-56 rounded-full bg-surface-container animate-pulse" />
              </div>
            )}
            {segmentsQuery.error && (
              <p className="text-body-md text-error text-center">{segmentsQuery.error}</p>
            )}
            {segmentsQuery.data && <PlateDiagram segments={segmentsQuery.data} />}
          </div>

          <div className="w-full lg:w-1/2 flex flex-col gap-space-md">
            {segmentsQuery.loading &&
              [0, 1, 2].map((index) => (
                <div
                  key={index}
                  className="h-28 rounded-2xl bg-surface-container-low animate-pulse"
                />
              ))}
            {segmentsQuery.data?.map((segment) => (
              <PlateBreakdownCard key={segment.id} segment={segment} />
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-space-xs">
              <div className="p-space-sm rounded-2xl bg-surface flex items-start gap-space-xs">
                <Icon name="water_drop" className="text-primary-container text-headline-sm" />
                <div className="flex flex-col">
                  <span className="text-label-lg text-on-surface">Liquid Baseline: Water</span>
                  <span className="text-body-sm text-secondary">
                    Zero-calorie pure water or green tea as standard beverage.
                  </span>
                </div>
              </div>
              <div className="p-space-sm rounded-2xl bg-surface flex items-start gap-space-xs">
                <Icon name="eco" className="text-tertiary-container text-headline-sm" />
                <div className="flex flex-col">
                  <span className="text-label-lg text-on-surface">Oils &amp; Essential Fats</span>
                  <span className="text-body-sm text-secondary">
                    1-2 tbsp extra virgin olive oil, avocado or crushed walnuts.
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-space-xs p-space-md rounded-2xl bg-inverse-surface text-on-primary flex items-start gap-space-md">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-primary-container/20 flex items-center justify-center">
                <Icon name="person" className="text-primary-container text-headline-sm" />
              </div>
              <div className="flex flex-col gap-space-xs">
                <p className="text-body-sm text-secondary-fixed-dim italic">
                  "Structuring meals with this geometry triggers a balanced thermic effect of food
                  (TEF) and smooths insulin secretion, preventing midday mental lethargy and curbing
                  hyperpalatable cravings."
                </p>
                <span className="text-label-md text-primary-fixed">
                  Dr. Aris Vane, Ph.D., Clinical Sports Nutritionist
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-[1280px] mx-auto px-gutter-sm md:px-gutter-lg pb-margin">
        {photosQuery.loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-52 rounded-lg bg-surface-container animate-pulse" />
            ))}
          </div>
        )}
        {photosQuery.error && (
          <p className="text-body-md text-error text-center">{photosQuery.error}</p>
        )}
        {photosQuery.data && <PhotoStrip photos={photosQuery.data} />}
      </section>

      <section className="w-full bg-surface-container-low py-margin-lg px-gutter-sm md:px-gutter-lg">
        <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-space-xl">
          <div className="flex flex-col gap-space-xs text-center items-center max-w-2xl mx-auto">
            <span className="text-label-md uppercase tracking-wider text-primary font-bold">
              Scientific Foundations
            </span>
            <h2 className="text-headline-lg font-bold text-on-surface">
              The Six Pillars of Metabolic Performance
            </h2>
            <p className="text-body-md text-secondary">
              Every biological pathway in your body depends on precise micronutrient cofactors and
              macronutrient ratios.
            </p>
          </div>

          {pillarsQuery.loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <div
                  key={index}
                  className="h-72 rounded-lg bg-surface-container-lowest shadow-card animate-pulse"
                />
              ))}
            </div>
          )}
          {pillarsQuery.error && (
            <p className="text-body-md text-error text-center">{pillarsQuery.error}</p>
          )}
          {pillarsQuery.data && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {pillarsQuery.data.map((pillar) => (
                <PillarCard key={pillar.id} pillar={pillar} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id="metabolic-timing"
        className="w-full max-w-[1280px] mx-auto px-gutter-sm md:px-gutter-lg py-margin-lg flex flex-col gap-space-xl scroll-mt-24"
      >
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <span className="text-label-md uppercase tracking-wider text-primary font-bold">
            Circadian Metabolism
          </span>
          <h2 className="text-headline-lg font-bold text-on-surface">
            4-Phase Daily Meal Timing Protocol
          </h2>
          <p className="text-body-md text-secondary">
            Nutrient timing aligns your body's insulin sensitivity with physical exertion patterns
            for peak energy and recovery.
          </p>
        </div>

        {phasesQuery.loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="h-56 rounded-lg bg-surface-container animate-pulse" />
            ))}
          </div>
        )}
        {phasesQuery.error && (
          <p className="text-body-md text-error text-center">{phasesQuery.error}</p>
        )}
        {phasesQuery.data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {phasesQuery.data.map((phase) => (
              <TimingPhaseCard key={phase.id} phase={phase} />
            ))}
          </div>
        )}
      </section>

      <GuideCta />
    </div>
  );
}

export default NutritionGuide;
