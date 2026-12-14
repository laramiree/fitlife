export type MacroTarget = {
  id: string;
  label: string;
  current: number;
  target: number;
  unit: string;
};

export type MacroSplit = {
  id: string;
  label: string;
  percent: number;
  colorClass: string;
};

export type WeekSummary = {
  range: string;
  matchedPercent: number;
  budgetOffset: number;
  targets: MacroTarget[];
  macroSplit: MacroSplit[];
};

export type PlannerDay = {
  id: string;
  label: string;
  date: string;
  kcal: number;
  protein: number;
  completed: boolean;
};

export type Meal = {
  id: string;
  slot: string;
  name: string;
  time: string;
  prepMinutes: number;
  kcal: number;
  protein: number;
  carbs: number;
  fats: number;
  tags: string[];
  image: string;
  logged: boolean;
};

export type GroceryItem = {
  id: string;
  name: string;
  amount: string;
};

export type MealSlotRow = {
  id: string;
  slot: string;
  colorClass: string;
  borderClass: string;
  meals: string[];
};

export type PlateSegment = {
  id: string;
  percent: number;
  title: string;
  tag: string;
  description: string;
  color: string;
  legendClass: string;
};

export type Pillar = {
  id: string;
  order: number;
  icon: string;
  iconClass: string;
  title: string;
  subtitle: string;
  subtitleClass: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  metricNote: string;
  sourcesLabel: string;
  sources: string;
};

export type TimingPhase = {
  id: string;
  order: number;
  window: string;
  title: string;
  focus: string;
  focusClass: string;
  description: string;
  example: string;
};

export type GuidePhoto = {
  id: string;
  caption: string;
  image: string;
};

export type DrinkCategory = {
  id: string;
  label: string;
  icon: string;
};

export type Drink = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  kcal: number;
  protein: number;
  carbs: number;
  fats: number;
  badge: string;
};

export type DrinkSection = {
  id: string;
  title: string;
  subtitle: string;
  drinks: Drink[];
};

export type FeaturedDrink = {
  name: string;
  tagline: string;
  description: string;
  image: string;
  kcal: number;
  protein: number;
  carbs: number;
  fats: number;
  highlights: string[];
};

export type DrinkProtocol = {
  id: string;
  icon: string;
  title: string;
  description: string;
};
