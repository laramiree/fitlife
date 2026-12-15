export interface Exercise {
  name: string
  target: string
  image: string
  reps: string
  rest: string
  tips: { title: string; text: string }[]
}

interface Movement {
  name: string
  description: string
  seconds: number
  note: string
  icon?: string
}

export interface Workout {
  id: string
  type: 'workout'
  title: string
  description: string
  category: string
  level: string
  equipment: string
  target: string
  duration: number
  calories: number
  image: string
  featured: boolean
  warmup: Movement[]
  exercises: Exercise[]
  cooldown: Movement[]
}

export interface Plan {
  id: string
  type: 'workoutPlan'
  title: string
  level: string
  description: string
  weeks: number
  daysPerWeek: number
  weeklyMinutes: number
  duration: string
  popular: boolean
  schedule: {
    day: string
    name: string
    duration: string
    type: string
    summary: string
  }[]
  features: string[]
}

export type FitnessItem = Workout | Plan
