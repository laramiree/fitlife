import Icon from '../../../components/ui/Icon'
import bowlImage from '../../assets/bowl.jpg'
import movementImage from '../../assets/movement.jpg'

export default function Vitality() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5 py-space-xl w-full" id="vitality">
      <div className="text-center max-w-3xl mx-auto mb-space-xl">
        <span className="block text-label-md text-primary uppercase tracking-wider">
          The Science of Vitality
        </span>
        <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-on-surface mt-space-xs">
          Why Nutrition &amp; Movement Are Inseparable
        </h2>
        <p className="text-body-md text-on-surface-variant mt-space-sm">
          True transformation is not about deprivation or exhaustion. It is a biological dialogue between what
          you put into your cells and how you mobilize them.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-xl items-stretch">
        <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-md flex flex-col">
          <div className="relative h-64 w-full">
            <img src={bowlImage} alt="A colorful vegetable bowl" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#0F172A]/80 via-transparent to-transparent flex items-end p-space-lg">
              <span className="px-space-md py-space-xs rounded-full bg-primary-container text-white text-label-md uppercase tracking-wider">
                Fuel System
              </span>
            </div>
          </div>
          <div className="p-space-lg flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-headline-md text-on-surface mb-space-sm">Why Nutrition Matters</h3>
              <p className="text-body-md text-on-surface-variant mb-space-lg">
                Food is biochemically active information. Every meal directs enzymatic activity, regulates
                hormonal circadian rhythms, and dictates cognitive alertness.
              </p>
              <div className="space-y-space-md">
                <div className="p-space-md rounded-2xl bg-surface-container-low">
                  <div className="flex items-center flex-wrap gap-1 justify-between mb-space-xs">
                    <span className="text-headline-sm text-on-surface">Microbiome Integrity</span>
                    <span className="text-label-md text-primary">+42% Immunity</span>
                  </div>
                  <p className="text-body-sm text-on-surface-variant">
                    Fiber-dense prebiotic foods foster diverse gut flora linked to neurotransmitter synthesis.
                  </p>
                </div>
                <div className="p-space-md rounded-2xl bg-surface-container-low">
                  <div className="flex items-center flex-wrap gap-1 justify-between mb-space-xs">
                    <span className="text-headline-sm text-on-surface">Glycemic Stability</span>
                    <span className="text-label-md text-primary">Zero Crashes</span>
                  </div>
                  <p className="text-body-sm text-on-surface-variant">
                    Complex whole grains combined with clean fats prevent insulin spikes and mid-day brain
                    fog.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-space-lg pt-space-md flex items-center gap-space-md">
              <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                <Icon name="eco" className="text-headline-sm!" />
              </div>
              <p className="text-body-sm text-on-surface">
                85% of long-term cellular health is determined by dietary consistency.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-md flex flex-col">
          <div className="relative h-64 w-full">
            <img
              src={movementImage}
              alt="Battle ropes in a training studio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0F172A]/80 via-transparent to-transparent flex items-end p-space-lg">
              <span className="px-space-md py-space-xs rounded-full bg-tertiary-container text-on-tertiary-container text-label-md uppercase tracking-wider">
                Engine System
              </span>
            </div>
          </div>
          <div className="p-space-lg flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-headline-md text-on-surface mb-space-sm">Why Movement Matters</h3>
              <p className="text-body-md text-on-surface-variant mb-space-lg">
                Skeletal muscle is an endocrine organ. Deliberate functional strain triggers anti-aging
                myokines, repairs insulin sensitivity, and shields joint health.
              </p>
              <div className="space-y-space-md">
                <div className="p-space-md rounded-2xl bg-surface-container-low">
                  <div className="flex items-center flex-wrap gap-1 justify-between mb-space-xs">
                    <span className="text-headline-sm text-on-surface">Cardiorespiratory VO2 Max</span>
                    <span className="text-label-md text-tertiary">2.4x Longevity</span>
                  </div>
                  <p className="text-body-sm text-on-surface-variant">
                    Zone 2 and threshold intervals preserve mitochondrial density and arterial flexibility.
                  </p>
                </div>
                <div className="p-space-md rounded-2xl bg-surface-container-low">
                  <div className="flex items-center flex-wrap gap-1 justify-between mb-space-xs">
                    <span className="text-headline-sm text-on-surface">Structural Density</span>
                    <span className="text-label-md text-tertiary">Spine &amp; Hip Care</span>
                  </div>
                  <p className="text-body-sm text-on-surface-variant">
                    Compound resistance training triggers osteoblast bone mineralization and protects joint
                    cartilage.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-space-lg pt-space-md flex items-center gap-space-md">
              <div className="w-10 h-10 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary">
                <Icon name="bolt" className="text-headline-sm!" />
              </div>
              <p className="text-body-sm text-on-surface">
                30 minutes of daily deliberate load reduces all-cause mortality by 31%.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
