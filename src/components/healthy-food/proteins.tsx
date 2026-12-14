type ProteinProps = {
  search: string;
  selectedfilter: string;
};
function Proteins({ search, selectedfilter }: ProteinProps) {
  const searchText = search.trim().toLowerCase();
  const proteinsfilters =
    selectedfilter === "All foods" ||
    selectedfilter === "High-Protein";
  const showSalmon =
    (proteinsfilters || selectedfilter === "Omega-3 & Fats") &&
    "wild alaskan salmon salamon protein omega-3 epa dha vitamin d3 astaxanthin b12"
      .includes(searchText);
  const showChicken =
    proteinsfilters &&
    "pasture chicken breast protein leucine niacin selenium"
      .includes(searchText);
  const showTofu =
    (proteinsfilters || selectedfilter === "Plant-Based") &&
    "sprouted tempeh tofu soybean protein isoflavones plant iron probiotics"
      .includes(searchText);
  const showEggs =
    proteinsfilters &&
    "eggs greek yogurt protein choline l-glutamine live cultures"
      .includes(searchText);
  return (
    <section
      id="proteins"
      className="grid grid-cols-1 gap-5 px-4 py-8 text-left sm:grid-cols-2 md:px-8 lg:grid-cols-4" >
      <h2 className="col-span-full font-serif text-2xl font-bold text-slate-900">
        Clean & Lean Proteins
      </h2>
      <p className="col-span-full text-sm text-slate-600">
        the fundemental building blocks for muscle protein synthesis, tissue recovery , and endocrine balance
      </p>
      <p className="col-span-full justify-self-end rounded-full bg-green-100 px-3 py-1 text-xs text-green-800">
        4 Core Selections
      </p>
      {!showSalmon && !showChicken && !showTofu && !showEggs && (
        <p className="col-span-full text-sm text-slate-600">
          No proteins match your search.
        </p>
      )}
      {showSalmon && (  <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              wild caught
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              25g protein/100g
            </span> </div>
          <img  src="/image/alaskan.jpg" alt=" wild alaskan salamon" width={320} className="h-40 w-full object-cover"  />
          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Wild Alaskan Salamon</h3>
          <p className="px-4 pt-2 text-sm text-slate-600">
            It's rich with EPA /DHA marine lipids and pure bioavailable proteins
          </p>
          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Vitamin D3</li>
            <li>Astaxanthin</li>
            <li>B12 Cobalamin</li>
          </ul>
          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Cook:Pan-sear skin side 4 min
          </p>
 </article>
      )}
      {showChicken && (  <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Pasture-Raised
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              31g protein/100g
            </span> </div>
          <img src="/image/chicken.jpg" alt="chicken breast"  width={320}    className="h-40 w-full object-cover"   />
          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Pasture Chicken Breast
          </h3>
          <p className="px-4 pt-2 text-sm text-slate-600">
            It's a high-protein and low-fat food that support muscle growth and repair as part of a balanced diet
          </p>
          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>High leucine</li>
            <li>Niacin</li>
            <li>Selenium</li>
          </ul>
          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            cook:Sous-vide or brake at 375 F
          </p>
        </article>  )}
      {showTofu && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Fermented
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              19g protein/100g
            </span>
          </div>
          <img src="/image/tofu.jpg"
            alt="Sprouted Tempeh & Tofu"
            width={320}
            className="h-40 w-full object-cover"  />
          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Sprouted Tempeh & Tofu
          </h3>
          <p className="px-4 pt-2 text-sm text-slate-600">
            Tempeh and tofu are versatile soybean foods that provide
            all nine essential amino acids.
          </p>
          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Isoflavones</li>
            <li>Plant Iron</li>
            <li>Probiotics</li>
          </ul>
          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            cook: air-fry 12 min at 400 F
          </p>
        </article> )}
      {showEggs && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Cultured Diary
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              17g protein/cup
            </span>
          </div>
          <img src="/image/eggs.jpg" alt="eggs and greek yogurt" width={320}   className="h-40 w-full object-cover"  />
          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Eggs & Greek Yogurt
          </h3>
          <p className="px-4 pt-2 text-sm text-slate-600">
            Eggs and Greek yogurt offer convenient protein options,
            combining Choline-packed yolks paired with slow digesting casein.
          </p>
          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Choline from Eggs</li>
            <li>L-Glutamine</li>
            <li>Live Cultured</li>
          </ul>
          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            cook: 6.5 min soft boil
          </p>
        </article>
      )}
    </section>
  );}
export default Proteins;