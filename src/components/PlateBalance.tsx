function PlateBalance() {
  return (
    <section
      className="plate-balance mx-4 my-8 grid items-center gap-6 rounded-3xl border border-stone-200 bg-[#faf9f0] p-6 text-left shadow-sm md:mx-8 md:grid-cols-2 md:p-10"
      
    >
      <div className="plate-description md:row-span-2">
        <p className="mb-3 text-xs font-bold tracking-wider text-green-800">
          DIETARY ARCHITECTURE
        </p>

        <h2
          id="plate-title"
          className="mb-3 font-serif text-2xl font-bold text-slate-900"
        >
          The FitLife Optimal Plate Balance
        </h2>

        <p className="mb-6 text-sm leading-relaxed text-slate-600">
          Engineered to stabilize blood glucose curves ,optimize sustained energy output and deliver the complete micronutrient array without a rigid caloric deprivation
        </p>

        <ul className="plate-breakdown list-none space-y-5 p-0">
          <li className="border-b-4 border-green-500 pb-2">
            <strong className="text-sm text-slate-800">
              40% Nutrient-Rich Carbs & Fiber
            </strong>
            <p className="mt-1 text-xs text-slate-500">
              Cruciferous vegetables & whole grains
            </p>
          </li>

          <li className="border-b-4 border-sky-500 pb-2">
            <strong className="text-sm text-slate-800">
              30% Clean & Lean Proteins
            </strong>
            <p className="mt-1 text-xs text-slate-500">
              Repair & satiety
            </p>
          </li>

          <li className="border-b-4 border-amber-500 pb-2">
            <strong className="text-sm text-slate-800">
              30% Healthy Essential Fats
            </strong>
            <p className="mt-1 text-xs text-slate-500">
              Hormonal & brain support
            </p>
          </li>
        </ul>
      </div>

      <div className="plate-center mx-auto flex h-56 w-56 items-center justify-center rounded-full bg-[conic-gradient(#22c55e_0%_40%,#0ea5e9_40%_70%,#f59e0b_70%_100%)]">
        <strong className="flex h-44 w-44 items-center justify-center rounded-full bg-[#faf9f0] text-center font-serif text-lg text-slate-800">
          Balanced Plate
        </strong>
      </div>

      <div className="text-center">
        <ul className="plate-legend flex list-none flex-wrap justify-center gap-4 p-0 text-xs font-semibold">
          <li className="text-green-700">Carbs 40%</li>
          <li className="text-sky-700">Protein 30%</li>
          <li className="text-amber-700">Fats 30%</li>
        </ul>
      </div>
    </section>
  );
}

export default PlateBalance;