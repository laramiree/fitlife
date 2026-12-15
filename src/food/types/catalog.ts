export type Food = {
  id: string
  type: 'food'
  category: string
  name: string
  image: string
  alt?: string
  description: string
  season: string
  giLabel: string
  nutrients: string[]
  benefit: string
  icon?: string
  tags?: string
  filters: string[]
}

export type Recipe = {
  id: string
  type: 'recipe'
  name: string
  title?: string
  description: string
  summary?: string
  intro?: string
  image: string
  mealType: string
  time: number
  activeTime?: number
  difficulty: string
  calories: number
  protein: number
  carbs: number
  fats: number
  tags: string
  prepTime: number
  cookTime: number
  servings: number
  items: { quantity: number; label: string; note?: string }[]
  steps: { title: string; text: string; time?: string }[]
  tip: string
  profile?: {
    badge: string
    fiber: number
    sugar: number
    sodium: number
    potassium: number
    ratios: number[]
    note: string
  }
}

export type Favorites = { saved: string[]; toggleSaved: (id: string) => void }

export type Activity = { logged: string[]; completed: string[] }
export type ActivityProps = {
  activity: Activity & { planned: string[] }
  toggle: (list: keyof Activity, id: string) => void
}
