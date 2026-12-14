export type Fruit = {
  id: string;
  recordType: string;
  category: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  season: string;
  giLabel: string;
  nutrients: string[];
  benefit: string;
  tags: string;
};
type FruitsProps = {
  fruits: Fruit[];
  search: string;
  selectedfilter: string;
};
function Fruits({ fruits, search, selectedfilter }: FruitsProps) {
  const searchText = search.trim().toLowerCase();
  const fruitsfilters =
    selectedfilter === "All foods" ||
    selectedfilter === "Plant-Based" ||
    selectedfilter === "Low Glycemic";
  const fruitsShowUp = fruits.filter(function (item) {
    const matchesSearch = item.tags
      .toLowerCase()
      .includes(searchText);
    return fruitsfilters && matchesSearch;
  });
  return (
    <section
      id="fruits"
      className="grid grid-cols-1 gap-5 px-4 py-8 text-left sm:grid-cols-2 md:px-8 lg:grid-cols-4">
      <h2 className="col-span-full font-serif text-2xl font-bold text-slate-900">
        Vibrant Fruits
      </h2>
      <p className="col-span-full text-sm text-slate-600">
        Rich in antioxidants, essential vitamins, natural hydration,
        and digestive polyphenols.
      </p>
      <p className="col-span-full justify-self-end rounded-full bg-green-100 px-3 py-1 text-xs text-green-800">
        {fruits.length} Core Selections
      </p>
      {fruits.length > 0 && fruitsShowUp.length === 0 && (
        <p className="col-span-full text-sm text-slate-600">
          No Fruits match your search.
        </p>
      )}
      {fruitsShowUp.map(function (item) {
        return (
          <article
            key={item.id}
            className="relative overflow-hidden rounded-xl border border-stone-200 bg-white" >
            <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
              <span className="rounded-full bg-slate-900 px-2 py-1 text-xs text-white">
                {item.season}
              </span>
              <span
                className={
                  item.giLabel.includes("Med")
                    ? "rounded-full bg-amber-100 px-2 py-1 text-xs text-amber-800"
                    : "rounded-full bg-green-100 px-2 py-1 text-xs text-green-800"   } >
                {item.giLabel}
              </span>
            </div>
            <img
              src={item.image}
              alt={item.alt}
              width={320}
              className="h-40 w-full object-cover" />
            <h3 className="px-4 pt-4 font-serif text-lg font-bold text-slate-900">
              {item.name}
            </h3>
            <p className="px-4 pt-2 text-sm text-slate-600">
              {item.description}
            </p>
            <ul className="mx-4 mt-3 flex list-none flex-wrap gap-1 p-0 text-xs text-slate-600 [&>li]:rounded-full [&>li]:bg-slate-100 [&>li]:px-2 [&>li]:py-1">
              {item.nutrients.map(function (nutrient) {
                return <li key={nutrient}>{nutrient}</li>;
              })}
            </ul>
            <p className="mx-4 mb-4 mt-4 border-t border-stone-100 pt-3 text-xs text-green-800">
              {item.benefit}
            </p>
          </article>
        );
      })}
    </section>
  );
}
export default Fruits;