type GrainsProps = {
  search: string;
  selectedfilter: string;
};

function Grains({ search, selectedfilter }: GrainsProps) {
  const searchText = search.trim().toLowerCase();

  const grainsfilters =
    selectedfilter === "All foods" ||
    selectedfilter === "Plant-Based" ||
    selectedfilter === "Low Glycemic";

  const showOats =
    grainsfilters &&
    "steel-cut oats beta-glucan thiamine sg fiber".includes(searchText);

  const showQuinoa =
    grainsfilters &&
    "tri-color quinoa complete protein iron manganese".includes(searchText);

  const showRice =
    grainsfilters &&
    "brown basmati rice resistant starch magnesium phosphorus"
      .includes(searchText);

  const showBarley =
    grainsfilters &&
    "sprouted farro barley fiber zinc lignans".includes(searchText);

  return (
    <section
      id="grains"
      className="grid grid-cols-1 gap-5 px-4 py-8 text-left sm:grid-cols-2 md:px-8 lg:grid-cols-4"
    >
      <h2 className="col-span-full font-serif text-2xl font-bold text-slate-900">
        Whole Grains & Complex Carbs
      </h2>

      <p className="col-span-full text-sm text-slate-600">
        Sustained glycemic release without insulin crashes to power aerobic and anarobic energy systems.
      </p>

      <p className="col-span-full justify-self-end rounded-full bg-green-100 px-3 py-1 text-xs text-green-800">
        Slow-Release Energy
      </p>

      {!showOats && !showQuinoa && !showRice && !showBarley && (
        <p className="col-span-full text-sm text-slate-600">
          No Grains match your search.
        </p>
      )}

      {showOats && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              satiety:88/100
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Low GI(42)
            </span>
          </div>

          <img src="/image/oats.jpg" alt="oats" width={320} className="h-40 w-full object-cover" />

          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Steel-Cut Oats
          </h3>

          <p className="px-4 pt-2 text-sm text-slate-600">
            unrefined groats rich in cholesterol-binding beta-glucan,
            a type of soluble fiber.
          </p>

          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Beta-Glucan</li>
            <li>Thiamine (B1)</li>
            <li>Sg Fiber</li>
          </ul>

          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Cardiovascular health marker.
          </p>
        </article>
      )}

      {showQuinoa && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              satiety:82/100
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Low GI(53)
            </span>
          </div>

          <img src="/image/quinoa.jpg" alt="quinoa" width={320} className="h-40 w-full object-cover" />

          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Tri-Color Quinoa
          </h3>

          <p className="px-4 pt-2 text-sm text-slate-600">
            A naturally gluten-free Andean pseudograin that provides
            all nine essential amino acids.
          </p>

          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>Complete Protein</li>
            <li>Iron</li>
            <li>Manganese</li>
          </ul>

          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            pre-workout fuel index.
          </p>
        </article>
      )}

      {showRice && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              satiety:76/100
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Low GI(50)
            </span>
          </div>

          <img src="/image/rice.jpg" alt="A bowl of brown basmati rice" width={320} className="h-40 w-full object-cover" />

          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Brown Basmati Rice
          </h3>

          <p className="px-4 pt-2 text-sm text-slate-600">
            An aromatic, long-grain rice that retains its bran
            and germ layers.
          </p>

          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>resistant starch</li>
            <li>Magnesium</li>
            <li>Phosphorus</li>
          </ul>

          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Clycogen replenishing.
          </p>
        </article>
      )}

      {showBarley && (
        <article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
            <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
              satiety:91/100
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
              Low GI(25)
            </span>
          </div>

          <img src="/image/barley.jpg" alt="Sprouted Farro & Barley" width={320} className="h-40 w-full object-cover" />

          <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
            Sprouted Farro & Barley
          </h3>

          <p className="px-4 pt-2 text-sm text-slate-600">
            Ancient Grains engineered by nature with unmatched chew and fiber density.
          </p>

          <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
            <li>11g Fiber</li>
            <li>Zinc</li>
            <li>lignans</li>
          </ul>

          <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
            Microbiome fuel source.
          </p>
        </article>
      )}
    </section>
  );
}

export default Grains;