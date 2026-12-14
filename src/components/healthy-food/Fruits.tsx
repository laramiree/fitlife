type FruitsProps={
  search:string
  selectedfilter:string;
};
function Fruits({search, selectedfilter}:FruitsProps) {
  const searchText=search.trim().toLowerCase();
  const fruitsfilters=
  selectedfilter==="All foods" || selectedfilter==="Plant-Based"  || selectedfilter==="Low Glycemic"
  const showberries= fruitsfilters && "wild berries blueberries blackberries rashberries vitamin c fiber".includes(searchText);
  const showCitrus = fruitsfilters &&  "citrus medley grapefruit oranges lemons bioflavonoids vitamin c hesperidin"
      .includes(searchText);
  const showPapaya =fruitsfilters && "papaya golden kiwi papain enzyme folate potassium"
      .includes(searchText);
  const showApples =fruitsfilters && "heritage apples pears pectin fiber quercetin boron"
      .includes(searchText);
  return(
    <section
      id="fruits"
      className="grid grid-cols-1 gap-5 px-4 py-8 text-left sm:grid-cols-2 md:px-8 lg:grid-cols-4">
      <h2 className="col-span-full font-serif text-2xl font-bold text-slate-900">
        Vibrant Fruits
      </h2>
      <p className="col-span-full text-sm text-slate-600">
        Rich in antioxidants, essential vitamins, natural hydration,
        and digestive polyphenols.
      </p> <p className="col-span-full justify-self-end rounded-full bg-green-100 px-3 py-1 text-xs text-green-800">
        4 Core Selections
      </p>{!showApples && !showCitrus&& !showPapaya && !showberries && (
  <p className="col-span-full text-sm text-slate-600">
    No Fruits match your search.
  </p>)}
  {showberries&&(<article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
        <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
          <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
            Summer Peak
          </span>
          <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
          Low GI (25)</span>
        </div>
        <img src="/image/wildberries.jpg" alt="A bowl of wild berries" width={320} className="h-40 w-full object-cover" />
        <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
          Wild Berries
        </h3>
        <p className="px-4 pt-2 text-sm text-slate-600">
          Wild blueberries, blackberries & red raspberries.
        </p>
        <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
          <li>Anthocyanins</li>
          <li>Vitamin C</li>
          <li>5.3 g Fiber</li>
        </ul>
        <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
          Brain & Cellular Defense
        </p>
      </article>)}
      {showCitrus&&(<article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
        <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
          <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
            Winter / Spring</span>
          <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
            Low GI (33)</span> </div>
        <img src="/image/citrusmedley.jpg" alt="citrus medley" width={320} className="h-40 w-full object-cover" />
        <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
        Citrus Medley </h3>
        <p className="px-4 pt-2 text-sm text-slate-600"> Ruby red grapefruit, Cara Cara oranges & Meyer lemons.</p>
         <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
          <li>Bioflavonoids</li>
          <li>High Vitamin C</li>
          <li>Hesperidin</li>
        </ul>
        <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
          Collagen & Iron Uptake
        </p>
      </article>)}
      {showPapaya&&(<article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
        <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
          <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
            Year-Round
          </span>
          <span className="rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-800"> Med GI (50)</span>
        </div>
        <img src="/image/papaya.jpg" alt="Papaya & Golden Kiwi" width={320} className="h-40 w-full object-cover" />
        <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
          Papaya & Golden Kiwi
        </h3>
        <p className="px-4 pt-2 text-sm text-slate-600">Enzyme-dense tropical fruits for gut health.</p>
        <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
          <li>Papain Enzyme</li>
          <li>Folate</li>
          <li>Potassium</li>
        </ul>
        <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
          Digestion & Recovery
        </p> </article>)}
      {showApples&&(<article className="relative overflow-hidden rounded-xl border border-stone-200 bg-white">
        <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
          <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
            Autumn Peak
          </span>
          <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
            Low GI (36)
          </span>
        </div>
        <img src="/image/apples&pears.jpg" alt="apples and pears" width={320} className="h-40 w-full object-cover" />
        <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
          Heritage Apples & Pears
        </h3>
        <p className="px-4 pt-2 text-sm text-slate-600">Crisp unpeeled fruit high in soluble pectin.</p>
        <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
          <li>Pectin Fiber</li>
          <li>Quercetin</li>
          <li>Boron</li>
        </ul>
        <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
          Microbiome Prebiotic
        </p></article>)}
    </section>);}
    export default  Fruits;