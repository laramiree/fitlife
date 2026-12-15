import Icon from '../../components/ui/Icon'
type Props = {
  query: string
  onSearch: (value: string) => void
  meal: string
  onMeal: (value: string) => void
  filters: string[]
  toggle: (value: string) => void
}
const meals = ['All Recipes', 'Breakfast', 'Lunch', 'Dinner', 'Snacks & Smoothies']
const targets = [
  {
    icon: 'fitness_center',
    label: 'High Protein',
    color: 'text-primary-fixed',
  },
  {
    icon: 'egg_alt',
    label: 'Keto',
    color: 'text-tertiary-container',
  },
  {
    icon: 'eco',
    label: 'Plant-Based',
    color: 'text-primary-fixed',
  },
  {
    icon: 'timer',
    label: 'Under 20 Mins',
    color: 'text-surface-variant',
  },
  {
    icon: 'grain',
    label: 'Gluten-Free',
    color: 'text-primary-fixed',
  },
]
export default function RecipeHero({ query, onSearch, meal, onMeal, filters, toggle }: Props) {
  return (
    <section className="relative w-full bg-inverse-surface text-inverse-on-surface overflow-hidden py-space-xl">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-tertiary-container/15 blur-2xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-gutter-lg relative z-10">
        <div className="max-w-3xl flex flex-col gap-space-sm mb-space-lg">
          <div className="inline-flex items-center gap-space-xs self-start px-space-md py-space-xs rounded-full bg-primary/20 text-primary-fixed text-label-md tracking-wider uppercase">
            <Icon name="restaurant_menu" className="text-body-sm! filled" /> Kitchen Lab &amp; Meal Prep
          </div>
          <h1 className="text-headline-lg text-white tracking-tight">
            Delicious, Chef-Crafted Recipes for Every Goal
          </h1>
          <p className="text-body-lg text-inverse-on-surface/80">
            Discover 1,200+ dietitian-approved meals engineered for vitality, fast preparation, and unmatched
            flavor.
          </p>
        </div>
        <div className="bg-surface-container-lowest/10 backdrop-blur-md rounded-2xl p-space-md flex flex-col gap-space-md shadow-xl">
          <div className="flex flex-col lg:flex-row items-center gap-space-md">
            <div className="relative w-full flex-1">
              <Icon
                name="search"
                className="absolute left-space-md top-1/2 -translate-y-1/2 text-inverse-on-surface/60"
              />
              <input
                className="w-full pl-12 pr-space-md py-space-sm bg-inverse-surface/80 rounded-full text-white placeholder-inverse-on-surface/50 text-body-md focus:outline-none focus:bg-inverse-surface shadow-inner"
                placeholder="Search ingredients or recipes..."
                type="text"
                aria-label="Search recipes"
                value={query}
                onChange={(event) => onSearch(event.target.value)}
              />
            </div>
            <div className="flex items-center gap-space-xs w-full lg:w-auto flex-wrap">
              {meals.map((item) => (
                <button
                  key={item}
                  aria-pressed={meal === item}
                  onClick={() => onMeal(item)}
                  className={
                    meal === item
                      ? 'px-space-md py-space-xs rounded-full bg-primary-container text-on-primary-container text-label-md whitespace-nowrap shadow-xs hover:scale-105 transition-all'
                      : 'px-space-md py-space-xs rounded-full bg-inverse-surface/60 hover:bg-inverse-surface text-inverse-on-surface text-label-md whitespace-nowrap transition-all'
                  }
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-space-xs flex-wrap pt-space-xs">
            <span className="text-label-md text-inverse-on-surface/60 mr-space-xs">Dietary Targets:</span>
            {targets.map((item) => (
              <button
                key={item.label}
                onClick={() => toggle(item.label)}
                aria-pressed={filters.includes(item.label)}
                className="flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container-lowest/15 hover:bg-surface-container-lowest/25 text-inverse-on-surface text-label-md transition-all aria-pressed:bg-primary-container aria-pressed:text-white"
              >
                <Icon name={item.icon} className={'text-body-sm! ' + item.color} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
