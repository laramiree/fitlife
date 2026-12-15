import Icon from '../../components/ui/Icon'
const swaps = [
  {
    type: 'Carb Upgrade',
    badge: '+400% Fiber',
    before: 'Instead of: White Refined Bread',
    reason: 'High GI (75+), stripped endosperm, triggers insulin surges & mid-afternoon energy drop.',
    after: 'Choose: Sprouted Sourdough',
    benefit: 'Naturally fermented lactobacillus reduces phytic acid, lowers GI to ~53, easy on digestion.',
    tip: 'Tip: Look for long-ferment (24h+) sourdough starters.',
  },
  {
    type: 'Fat & Dressing Upgrade',
    badge: '0g Added Sugar',
    before: 'Instead of: Sugary Bottled Ranch/Dressings',
    reason: 'Loaded with high Omega-6 soybean oil, corn syrup, preservatives, and oxidized fats.',
    after: 'Choose: EVOO & Lemon Emulsion',
    benefit:
      'Unrefined cold-pressed olive oil, raw citrus, sea salt, and crushed garlic loaded with oleocanthal.',
    tip: 'Tip: Whisk in 1 tsp Dijon mustard for natural emulsion.',
  },
  {
    type: 'Hydration Upgrade',
    badge: 'Clean Osmosis',
    before: 'Instead of: Sodas & Energy Drinks',
    reason: '39g+ liquid high fructose syrup, artificial dyes, phosphoric acid bone demineralization.',
    after: 'Choose: Electrolyte Botanical Infusion',
    benefit:
      'Cold steeped hibiscus, mint, magnesium malate pinch, and raw lime providing cellular hydration.',
    tip: 'Tip: Steep cold in fridge overnight for smooth aromatic extraction.',
  },
]
export default function FoodSwaps() {
  return (
    <section className="w-full bg-surface-container-low py-16 px-margin sm:px-gutter-lg mb-space-xl">
      <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
          <div>
            <div className="inline-flex items-center gap-1.5 text-primary text-label-md uppercase tracking-wider mb-1">
              <Icon name="swap_horiz" className="text-body-md!" />
              <span>Micro-Upgrades</span>
            </div>
            <h2 className="text-headline-lg text-on-surface">Smart Food Swaps Guide</h2>
            <p className="text-body-md text-on-surface-variant max-w-2xl mt-1">
              Simple ingredient shifts that exponentially increase nutrient density, eliminate metabolic
              inflammatory triggers, and stabilize daily sustained energy.
            </p>
          </div>
          <span className="text-label-md text-secondary hidden md:block">Evidence-Based Substitutions</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {swaps.map((swap) => (
            <div
              className="bg-surface-container-lowest rounded-3xl p-space-lg md:max-lg:p-3 shadow-xs border border-surface-container-high flex flex-col justify-between"
              key={swap.type}
            >
              <div>
                <div className="flex items-center justify-between pb-space-sm mb-space-sm border-b border-surface-container">
                  <span className="text-label-md font-semibold text-secondary uppercase tracking-wider">
                    {swap.type}
                  </span>
                  <span className="bg-primary/10 text-primary text-label-md px-2 py-0.5 rounded-full">
                    {swap.badge}
                  </span>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-2xl bg-error-container/20 mb-3">
                  <Icon name="cancel" className="text-error text-body-lg! mt-0.5" />
                  <div>
                    <span className="text-label-lg text-error font-semibold block">{swap.before}</span>
                    <span className="block text-body-sm text-on-surface-variant">{swap.reason}</span>
                  </div>
                </div>
                <div className="flex justify-center my-1">
                  <Icon name="south" className="text-primary text-headline-sm!" />
                </div>
                <div className="flex items-start gap-3 p-3 rounded-2xl bg-emerald-500/10">
                  <Icon name="check_circle" className="text-primary-container text-body-lg! mt-0.5 filled" />
                  <div>
                    <span className="text-label-lg text-primary font-semibold block">{swap.after}</span>
                    <span className="block text-body-sm text-on-surface">{swap.benefit}</span>
                  </div>
                </div>
              </div>
              <div className="mt-space-md pt-space-xs text-xs text-secondary flex items-center gap-1">
                <Icon name="lightbulb" className="text-body-sm! text-primary-container" />
                <span>{swap.tip}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
