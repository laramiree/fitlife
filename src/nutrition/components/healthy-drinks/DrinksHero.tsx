import type { DrinkCategory } from '../../types/nutrition'
import Icon from '../../../components/ui/Icon'

type Props = {
  count: number
  search: string
  onSearch: (value: string) => void
  categories: DrinkCategory[]
  activeCategoryId: string
  onCategoryChange: (id: string) => void
}

function DrinksHero({ categories, activeCategoryId, onCategoryChange, count, search, onSearch }: Props) {
  return (
    <div className="relative w-full overflow-hidden bg-surface py-margin-lg">
      <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-tertiary-container/10 blur-3xl pointer-events-none" />

      <div className="w-full max-w-[1280px] mx-auto px-gutter-sm min-[380px]:px-gutter-lg flex flex-col gap-space-lg relative z-10">
        <div className="flex items-center gap-space-sm">
          <span className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-primary/10 text-primary text-label-lg tracking-wider uppercase">
            <Icon name="water_drop" className="text-[16px]!" />
            REFRESHING &amp; CELLULAR NOURISHMENT
          </span>
          <span className="hidden md:inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container text-secondary text-label-md">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
            Cold-Extraction Certified
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
          <div className="lg:col-span-8 flex flex-col gap-space-sm">
            <h1 className="font-display text-display-mobile min-[380px]:text-display text-on-surface tracking-tight">
              Nourish Every Cell with Pure, <span className="text-primary">Vitalizing Drinks</span>
            </h1>
            <p className="text-body-lg text-secondary max-w-2xl">
              Explore 100% natural cold-pressed juices, protein-packed smoothies, electrolyte-infused waters,
              and therapeutic herbal elixirs engineered without refined sugars.
            </p>
          </div>

          <div className="lg:col-span-4 flex items-center justify-start lg:justify-end gap-2 sm:gap-space-md">
            <div className="bg-surface-container-lowest p-2 md:p-space-md rounded-lg shadow-xs flex items-center gap-2 md:gap-space-md">
              <div className="size-8 sm:size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Icon name="eco" />
              </div>
              <div className="flex flex-col">
                <span className="text-headline-sm font-bold text-on-surface">0g</span>
                <span className="text-label-md text-secondary">Added Cane Sugar</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-2 md:p-space-md rounded-lg shadow-xs flex items-center gap-2 md:gap-space-md">
              <div className="size-8 sm:size-12 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary">
                <Icon name="bolt" />
              </div>
              <div className="flex flex-col">
                <span className="text-headline-sm font-bold text-on-surface">100%</span>
                <span className="text-label-md text-secondary">Bio-Available</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-space-md flex flex-col gap-2 xl:flex-row xl:items-center">
          <div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs no-scrollbar">
            {categories.map((category) => {
              const isActive = category.id === activeCategoryId

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(category.id)}
                  className={`drink-filter-btn px-space-md xl:px-gutter py-space-sm rounded-full text-label-lg transition-all active:scale-95 flex items-center gap-space-xs whitespace-nowrap ${
                    isActive
                      ? 'bg-inverse-surface text-on-primary shadow-xs hover:brightness-110'
                      : 'bg-surface-container text-secondary hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  <Icon name={category.icon} className="text-[18px]!" />
                  {category.label}
                  {category.id === 'all' && ' (' + count + ')'}
                </button>
              )
            })}
          </div>
          <label className="flex items-center gap-2 bg-white rounded-full border border-outline-variant/60 px-3 py-2 xl:ml-auto text-secondary">
            <Icon name="search" className="text-[18px]!" />
            <input
              type="search"
              className="text-body-sm min-w-0 w-full xl:w-24"
              aria-label="Search drinks"
              placeholder="Search drinks"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
            />
          </label>
        </div>
      </div>
    </div>
  )
}

export default DrinksHero
