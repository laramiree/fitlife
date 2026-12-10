type Fatsprops = {
  search: string;
  selectedfilter: string;
};

function Fats({ search, selectedfilter }: Fatsprops) {
  const searchText = search.trim().toLowerCase();

  const fatsfilters =
    selectedfilter === "All foods" ||
    selectedfilter === "Plant-Based" ||
    selectedfilter === "Omega-3 & Fats";

  const showoil =
    fatsfilters &&
    "extra virgin olive oil oleocanthal vitamin e 73% monounsaturated"
      .includes(searchText);

  const showNuts =
    fatsfilters &&
    "raw walnuts almonds nuts omega-3 ala alpha-linolenic acid biotin magnesium"
      .includes(searchText);

  const showSeeds =
    fatsfilters &&
    "chia flax seeds fiber omega-3 ala mucilage lignans phosphorus"
      .includes(searchText);

  const showAvocado =
    (fatsfilters || selectedfilter === "Low Glycemic") &&
    "fresh hass avocado monounsaturated oleic acid potassium lutein"
      .includes(searchText);

  return (
    <section
      id="fats"
      className="grid grid-cols-1 gap-5 px-4 py-8 text-left sm:grid-cols-2 md:px-8 lg:grid-cols-4"
    >
      <h2 className="col-span-full font-serif text-2xl font-bold text-slate-900">
        Heart-Healthy Essential Fats
      </h2>

      <p className="col-span-full text-sm text-slate-600">
        Crucial for neurological myelination, sterol hormone
        synthesis, and cellular membrane flexibility.
      </p>

      <p className="col-span-full justify-self-end rounded-full bg-green-100 px-3 py-1 text-xs text-green-800">
        Cellular & Brain Health
      </p>

      {!showAvocado && !showSeeds && !showoil && !showNuts && (
        <p className="col-span-full text-sm text-slate-600">
          No Fats match your search.
        </p>
      )}

      {showoil && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              First Cold-Press
            </span>

            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Smoke Pt: 405°F
            </span>
          </div>

          <img
            src="/image/oil.jpg"
            alt="olive oil"
            width={320}
            className="h-40 w-full object-cover"
          />

          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Extra Virgin Olive Oil
          </h3>

          <p className="px-4 pt-2 text-sm text-slate-600">
            High-polyphenol unrefined liquid gold rich in
            oleic acid (Omega-9).
          </p>

          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Oleocanthal</li>
            <li>Vitamin E</li>
            <li>73% Monounsaturated</li>
          </ul>

          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Best for salads & medium sauté.
          </p>
        </article>
      )}

      {showNuts && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Raw & Unsalted
            </span>

            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              2.5 g ALA / 28 g
            </span>
          </div>

          <img
            src="/image/almonds.jpg"
            alt="Raw Walnuts & Almonds"
            width={320}
            className="h-40 w-full object-cover"
          />

          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Raw Walnuts & Almonds
          </h3>

          <p className="px-4 pt-2 text-sm text-slate-600">
            High ALA plant omega-3s supporting neurocognition
            and vascular elasticity.
          </p>

          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Alpha-Linolenic Acid</li>
            <li>Biotin</li>
            <li>Magnesium</li>
          </ul>

          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Daily optimal: 1 closed handful.
          </p>
        </article>
      )}

      {showSeeds && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Super Seeds
            </span>

            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              10 g Fiber / 2 tbsp
            </span>
          </div>

          <img
            src="/image/seeds.jpg"
            alt="Chia & Flax Seeds"
            width={320}
            className="h-40 w-full object-cover"
          />

          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Chia & Flax Seeds
          </h3>

          <p className="px-4 pt-2 text-sm text-slate-600">
            Hydrophilic gel-forming mucilage fiber with dense
            Omega-3 ALA content.
          </p>

          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Mucilage Fiber</li>
            <li>Lignans</li>
            <li>Phosphorus</li>
          </ul>

          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Use ground for maximum nutrient release.
          </p>
        </article>
      )}

      {showAvocado && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              Whole Wholefood Fat
            </span>

            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Low GI (10)
            </span>
          </div>

          <img
            src="/image/avocado.jpg"
            alt="Fresh Hass Avocado"
            width={320}
            className="h-40 w-full object-cover"
          />

          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Fresh Hass Avocado
          </h3>

          <p className="px-4 pt-2 text-sm text-slate-600">
            Loaded with monounsaturated oleic acid and more
            potassium than a banana.
          </p>

          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Oleic Acid</li>
            <li>Potassium</li>
            <li>Lutein</li>
          </ul>

          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Enhances carotenoid absorption 4×.
          </p>
        </article>
      )}
    </section>
  );
}

export default Fats;