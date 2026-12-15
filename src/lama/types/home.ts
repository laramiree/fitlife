export interface Recipe {
  id: string
  type: 'homeRecipe'
  name: string
  description: string
  image: string
  tag: string
  minutes: number
  calories: string
  protein: string
  extra: string
  ingredients: string[]
  instructions: string
}

export interface Program {
  id: string
  type: 'homeProgram'
  name: string
  description: string
  tag: string
  weeks: number
  focus: string
  frequency: string
  equipment: string
  sessions: string[]
}
