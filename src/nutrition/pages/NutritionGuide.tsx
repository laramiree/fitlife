import type { Macros } from '../types/nutrition'
import useNutrition from '../hooks/useNutrition'
import PageStatus from '../components/PageStatus'
import BalancedPlate from '../components/nutrition-guide/BalancedPlate'
import GuideHero from '../components/nutrition-guide/GuideHero'
import GuideCta from '../components/nutrition-guide/GuideCta'
import PillarCard from '../components/nutrition-guide/PillarCard'
import PhotoStrip from '../components/nutrition-guide/PhotoStrip'
import TimingPhaseCard from '../components/nutrition-guide/TimingPhaseCard'

function NutritionGuide({ onTargets }: { onTargets: (targets: Macros) => void }) {
  const { data, status, retry } = useNutrition('nutritionGuide')
  if (data?.type !== 'nutritionGuide') return <PageStatus status={status} retry={retry} />
  return (
    <div className="flex flex-col w-full">
      <title>Nutrition Guide | FitLife</title>
      <GuideHero />
      <BalancedPlate segments={data.segments} />
      <section className="w-full max-w-[1280px] mx-auto px-gutter-sm md:px-gutter-lg pb-margin">
        <PhotoStrip photos={data.photos} />
      </section>
      <section className="w-full bg-surface-container-low py-margin-lg px-gutter-sm md:px-gutter-lg">
        <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-space-xl">
          <div className="flex flex-col gap-space-xs text-center items-center max-w-2xl mx-auto">
            <span className="text-label-md uppercase tracking-wider text-primary font-bold">
              Scientific Foundations
            </span>
            <h2 className="text-headline-lg-mobile min-[380px]:text-headline-lg font-bold text-on-surface">
              The Six Pillars of Metabolic Performance
            </h2>
            <p className="text-body-md text-secondary">
              Every biological pathway in your body depends on precise micronutrient cofactors and
              macronutrient ratios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {data.pillars.map((pillar) => (
              <PillarCard key={pillar.id} pillar={pillar} />
            ))}
          </div>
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
          <h2 className="text-headline-lg-mobile min-[380px]:text-headline-lg font-bold text-on-surface">
            4-Phase Daily Meal Timing Protocol
          </h2>
          <p className="text-body-md text-secondary">
            Nutrient timing aligns your body's insulin sensitivity with physical exertion patterns for peak
            energy and recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {data.phases.map((phase) => (
            <TimingPhaseCard key={phase.id} phase={phase} />
          ))}
        </div>
      </section>

      <GuideCta onTargets={onTargets} />
    </div>
  )
}

export default NutritionGuide
