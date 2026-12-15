import Icon from '../../components/ui/Icon'

export default function PlateBalance() {
  return (
    <section className="max-w-7xl mx-auto w-full px-margin sm:px-gutter-lg -mt-8 mb-space-xl relative z-10">
      <div className="bg-surface-container-lowest rounded-3xl p-space-md sm:p-space-xl shadow-lg border border-surface-container-highest flex flex-col lg:flex-row items-center justify-between gap-space-xl">
        <div className="w-full lg:w-1/2 flex flex-col gap-space-sm">
          <div className="flex items-center gap-space-xs text-primary text-label-md uppercase tracking-wider">
            <Icon name="pie_chart" className="text-body-md!" />
            <span>Dietary Architecture</span>
          </div>
          <h2 className="text-headline-md text-on-surface">The FitLife Optimal Plate Balance</h2>
          <p className="text-body-md text-on-surface-variant leading-relaxed">
            Engineered to stabilize blood glucose curves, optimize sustained energy output, and deliver the
            complete micronutrient array without rigid caloric deprivation.
          </p>
          <div className="space-y-space-sm mt-space-xs">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-label-lg text-on-surface flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span> 40% Nutrient-Rich
                  Carbs &amp; Fiber
                </span>
                <span className="text-label-md text-secondary">Cruciferous &amp; Whole Grains</span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full bg-primary-container rounded-full w-[40%] transition-all duration-500"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-label-lg text-on-surface flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-sky-500 inline-block"></span> 30% Clean &amp; Lean
                  Proteins
                </span>
                <span className="text-label-md text-secondary">Repair &amp; Satiety</span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full bg-tertiary-container rounded-full w-[30%] transition-all duration-500"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-label-lg text-on-surface flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span> 30% Healthy
                  Essential Fats
                </span>
                <span className="text-label-md text-secondary">Hormonal &amp; Brain Support</span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full w-[30%] transition-all duration-500"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-5/12 flex flex-col items-center justify-center bg-surface-container-low rounded-2xl p-space-lg relative overflow-hidden">
          <div className="relative w-64 max-w-full aspect-square sm:w-72 sm:h-72 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
              <circle cx="100" cy="100" fill="none" r="82" stroke="#E2E8F0" strokeWidth="16"></circle>
              <circle
                cx="100"
                cy="100"
                fill="none"
                r="82"
                stroke="#22C55E"
                strokeDasharray="206 515"
                strokeDashoffset="0"
                strokeLinecap="round"
                strokeWidth="16"
              ></circle>
              <circle
                cx="100"
                cy="100"
                fill="none"
                r="82"
                stroke="#0284C7"
                strokeDasharray="154.5 515"
                strokeDashoffset="-210"
                strokeLinecap="round"
                strokeWidth="16"
              ></circle>
              <circle
                cx="100"
                cy="100"
                fill="none"
                r="82"
                stroke="#F59E0B"
                strokeDasharray="150 515"
                strokeDashoffset="-370"
                strokeLinecap="round"
                strokeWidth="16"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <Icon name="restaurant" className="text-primary-container text-display!" />
              <span className="text-headline-sm text-on-surface mt-1">Balanced Plate</span>
              <span className="text-label-md text-secondary">Anti-Inflammatory</span>
            </div>
          </div>
          <div className="flex items-center gap-space-md mt-space-md text-center">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
              <span className="text-label-md text-on-surface">Carbs 40%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7]"></span>
              <span className="text-label-md text-on-surface">Protein 30%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span className="text-label-md text-on-surface">Fats 30%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
