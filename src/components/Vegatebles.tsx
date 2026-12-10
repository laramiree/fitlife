type VegetablesProps = {
  search: string;
  selectedfilter: string;
};
function Vegetables({ search, selectedfilter }: VegetablesProps) {
  const searchText = search.trim().toLowerCase();''
  const vegetablesfilters =
    selectedfilter === "All foods" ||
    selectedfilter === "Plant-Based" ||
    selectedfilter === "Low Glycemic";
  const showGreens =
    vegetablesfilters &&
    "dark leafy greens kale spinach swiss chard vitamin k1 lutein magnesium"
      .includes(searchText);
  const showTrio =
    vegetablesfilters &&
    "cruciferous trio broccoli brussels sprouts romanesco sulforaphane indole-3-carbinol calcium"
      .includes(searchText);
  const showPeppers =
    vegetablesfilters &&
    "colorful peppers bell peppers capsanthin beta-carotene b6 complex"
      .includes(searchText);
  const showAsparagus =
    vegetablesfilters &&
    "asparagus zucchini glutathione folate copper"
      .includes(searchText);
  return (
    <section
      id="vegetables"
      className="grid grid-cols-1 gap-5 px-4 py-8 text-left sm:grid-cols-2 md:px-8 lg:grid-cols-4" >
      <h2 className="col-span-full font-serif text-2xl font-bold text-slate-900">
        Nutrient-Dense Vegetables
      </h2>
      <p className="col-span-full text-sm text-slate-600">
        Leafy greens, cruciferous powerhouses, and mineral-dense
        garden vegetables for structural strength.
      </p>
      <p className="col-span-full justify-self-end rounded-full bg-green-100 px-3 py-1 text-xs text-green-800">
        4 Core Selections
      </p>
      {!showGreens && !showPeppers && !showTrio && !showAsparagus && ( <p className="col-span-full text-sm text-slate-600">
          No vegatables match your search. </p>  )}
      {showGreens && (  <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Year-Round
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              3.8 g Fiber / Cup
            </span>
          </div>
          <img src="/image/greens.jpg" alt="dark leafy greens" width={320} className="h-40 w-full object-cover" />
          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Dark Leafy Greens
          </h3>
          <p className="px-4 pt-2 text-sm text-slate-600">
            Lacinato kale, baby spinach, and Swiss chard.
          </p>
          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Vitamin K1</li>
            <li>Lutein</li>
            <li>Magnesium</li>
          </ul>
          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Prep Tip: Lightly sauté with extra virgin olive oil or
            lemon to unlock fat-soluble vitamin absorption.
          </p>
        </article> )}
           {showTrio && (<article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Autumn / Winter
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              4.1 g Fiber / Cup
            </span></div>
          <img src="/image/trio.jpg" alt="Cruciferous Trio" width={320} className="h-40 w-full object-cover" />
          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Cruciferous Trio
          </h3>
          <p className="px-4 pt-2 text-sm text-slate-600">
            Broccoli florets, Brussels sprouts & Romanesco.   </p>
          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Sulforaphane</li>
            <li>Indole-3-Carbinol</li>
            <li>Calcium</li>
          </ul>
          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Prep Tip: Chop and let rest 10 minutes prior to cooking
            to maximize sulforaphane synthesis.
          </p> </article>    )}
      {showPeppers && (<article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Summer / Fall
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Low GI (15)
            </span>
          </div>
          <img src="/image/peppers.jpg" alt="peppers" width={320} className="h-40 w-full object-cover" />
          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Colorful Peppers
          </h3>
          <p className="px-4 pt-2 text-sm text-slate-600">
            Thick-walled bell peppers & roasted root varieties.
          </p>
          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Capsanthin</li>
            <li>Beta-Carotene</li>
            <li>B6 Complex</li>
          </ul>
          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Prep Tip: Enjoy raw for peak Vitamin C; roast lightly
            for enhanced lycopene absorption.
          </p>
        </article>)}
      {showAsparagus && (<article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Spring Peak
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Low GI (15)
            </span>
          </div>
          <img src="/image/asparagus.jpg" alt="Asparagus & Zucchini" width={320} className="h-40 w-full object-cover" />
          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Asparagus & Zucchini
          </h3>
          <p className="px-4 pt-2 text-sm text-slate-600">
            Natural diuretic botanicals high in glutathione.  </p>
          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Glutathione</li>
            <li>Folate</li>
            <li>Copper</li>
          </ul>
          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Prep Tip: Flash grill or steam for 3–4 minutes to keep
            a crisp, tender snap.   </p>
        </article>
      )} </section> );}
export default Vegetables;