import { getRows } from '../../api'
import type { FitnessItem, Workout, Plan } from '../types/fitness'

export async function getWorkouts(): Promise<Workout[]> {
  const items: FitnessItem[] = await getRows('workouts', 'workout')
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
  const items: FitnessItem[] = await getRows('workouts', 'workoutPlan')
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
