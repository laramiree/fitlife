import Icon from '../../components/ui/Icon'
type Props = {
  query: string
  onSearch: (value: string) => void
  filter: string
  onFilter: (value: string) => void
}
const filters = [
  {
    label: 'All Foods',
    value: 'all',
  },
  {
    label: 'Plant-Based',
    value: 'plant-based',
  },
  {
    label: 'High Protein',
    value: 'high-protein',
  },
  {
    label: 'Low Glycemic',
    value: 'low-gi',
  },
  {
    label: 'Omega-3 & Fats',
    value: 'omega-rich',
  },
]
export default function FoodHero({ query, onSearch, filter, onFilter }: Props) {
  return (
    <section className="relative w-full bg-[#0F172A] text-inverse-on-surface px-margin sm:px-gutter-lg pt-12 pb-20 overflow-hidden">
      <div className="absolute -top-32 -right-24 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary/25 rounded-full blur-3xl pointer-events-none"></div>
      <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-space-xs bg-primary-container/20 text-primary-fixed border border-primary-container/30 px-space-md py-1 rounded-full mb-space-md">
          <Icon name="eco" className="text-body-sm! text-primary-container filled" />
          <span className="text-label-md tracking-wider uppercase font-semibold">NOURISH YOUR BODY</span>
        </div>
        <h1 className="text-headline-lg sm:text-display text-white max-w-4xl tracking-tight leading-tight sm:leading-[1.15]">
          The Essential Guide to Whole, <span className="text-primary-container">Nutrient-Dense Food</span>
        </h1>
        <p className="text-body-lg text-inverse-on-surface/80 max-w-2xl mt-space-md mb-space-xl">
          Explore essential food categories curated by registered dietitians to boost baseline vitality,
          promote deep cellular recovery, and fuel everyday physical conditioning.
        </p>
        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md rounded-2xl p-space-sm sm:p-space-md shadow-xl flex flex-col gap-space-md">
          <div className="relative w-full flex items-center bg-white rounded-full px-space-md py-space-xs shadow-xs">
            <Icon name="search" className="text-secondary text-body-lg! mr-space-xs" />
            <input
              className="w-full bg-transparent text-on-surface text-body-sm sm:text-body-md placeholder:text-secondary/70 focus:outline-none py-space-xs"
              placeholder="Search vibrant foods, key nutrients, or benefits (e.g., Omega-3, Kale, Fiber)..."
              type="text"
              id="food-search"
              aria-label="Search foods"
              value={query}
              onChange={(event) => onSearch(event.target.value)}
            />
            {query && (
              <button
                className="text-secondary/60 hover:text-on-surface p-1 rounded-full transition-colors"
                aria-label="Clear search"
                onClick={() => {
                  onSearch('')
                  document.getElementById('food-search')?.focus()
                }}
              >
                <Icon name="close" className="text-body-md!" />
              </button>
            )}
          </div>
          <div className="flex items-center justify-center flex-wrap gap-space-xs sm:gap-space-sm">
            {filters.map((item) => (
              <button
                key={item.value}
                aria-pressed={filter === item.value}
                onClick={() => onFilter(item.value)}
                className={
                  filter === item.value
                    ? 'px-4 py-1.5 rounded-full text-label-md transition-all duration-200 bg-primary-container text-white shadow-xs'
                    : 'px-4 py-1.5 rounded-full text-label-md transition-all duration-200 bg-white/15 text-inverse-on-surface hover:bg-white/25'
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
