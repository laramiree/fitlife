export type PlannerDay = Macros & {
  id: string
  label: string
  date: string
  completed: boolean
}

export type Macros = {
  kcal: number
  protein: number
  carbs: number
  fats: number
}

export type GroceryItem = { name: string; amount: string }

export type Meal = Macros & {
 recipeId?: string
  name: string
  title: string
  slot: number
  prepMinutes: number
  tags: string[]
  image: string
  ingredients: GroceryItem[]
  method: string
}

export type Slot = { id: string; slot: string; time: string; label: string }
export type Planner = {
  type: 'mealPlanner'
  targets: Macros
  slots: Slot[]
  menu: string[][]
  meals: Meal[]
}

export type MealSlotRow = {
  id: string
  slot: string
  colorClass: string
  borderClass: string
  meals: string[]
}

export type PlateSegment = {
  label: string
  id: string
  percent: number
  title: string
  tag: string
  description: string
  color: string
  legendClass: string
}

export type Pillar = {
  id: string
  order: number
  icon: string
  iconClass: string
  title: string
  subtitle: string
  subtitleClass: string
  description: string
  metricLabel: string
  metricValue: string
  metricNote: string
  sourcesLabel: string
  sources: string
}

export type TimingPhase = {
  id: string
  order: number
  window: string
  title: string
  focus: string
  focusClass: string
  description: string
  example: string
}

export type GuidePhoto = {
  id: string
  caption: string
  image: string
}

export type DrinkCategory = {
  id: string
  label: string
  icon: string
}

export type Guide = {
  type: 'nutritionGuide'
  segments: PlateSegment[]
  pillars: Pillar[]
  phases: TimingPhase[]
  photos: GuidePhoto[]
}
export type Recipe = Macros & {
  name: string
  prepTime: string
  ingredients: string[]
  method: string
}
export type Drink = Recipe & {
  description: string
  image: string
}
export type FeaturedDrink = Drink & {
  tagline: string
  highlights: string[]
}
export type DrinkProtocol = {
  id: string
  icon: string
  title: string
  description: string
  note: string
}
export type DrinkDetail = Drink & {
  id: string
  badge: string
  metaLabel: string
  metaLabelClass: string
  topChipText: string
  topChipClass: string
  topChipSide: 'left' | 'right'
  badgeIcon: string
  badgeClass: string
  formulation: string
  layout: 'grid' | 'row'
}

export type DrinkSectionDetail = {
  id: string
  title: string
  subtitle: string
  eyebrow: string
  eyebrowIcon: string
  drinks: DrinkDetail[]
}

export type Drinks = {
  type: 'healthyDrinks'
  categories: DrinkCategory[]
  featured: FeaturedDrink
  sections: DrinkSectionDetail[]
  protocols: DrinkProtocol[]
}
export type Nutrition = Drinks | Guide | Planner
