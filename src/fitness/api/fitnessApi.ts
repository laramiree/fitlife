import type { FitnessItem, Workout, Plan } from '../types/fitness'

const fitnessUrl = 'https://6b1c528e7373e3cd83ec9c78.mockapi.io/workouts'

async function getFitnessItems(): Promise<FitnessItem[]> {
  const response = await fetch(fitnessUrl)
  if (!response.ok) throw new Error('HTTP error ' + response.status)
  const data = await response.json()
  if (!Array.isArray(data)) throw new Error('Invalid fitness data')
  return data
}

export async function getWorkouts(): Promise<Workout[]> {
  const items = await getFitnessItems()
  const workouts = items.filter((item) => item.type === 'workout')
  for (const workout of workouts) {
    if (
      !workout.id ||
      !workout.title ||
      typeof workout.duration !== 'number' ||
      workout.duration <= 0 ||
      !Array.isArray(workout.warmup) ||
      !Array.isArray(workout.cooldown) ||
      !Array.isArray(workout.exercises) ||
      !workout.exercises.every((exercise) => Array.isArray(exercise.tips))
    ) {
      throw new Error('Incomplete workout')
    }
  }
  return workouts
}

export async function getPlans(): Promise<Plan[]> {
  const items = await getFitnessItems()
  const plans = items.filter((item) => item.type === 'workoutPlan')
  for (const plan of plans) {
    if (
      !plan.id ||
      !plan.level ||
      typeof plan.duration !== 'string' ||
      !Array.isArray(plan.features) ||
      !Array.isArray(plan.schedule)
    ) {
      throw new Error('Incomplete plan')
    }
  }
  return plans
}
