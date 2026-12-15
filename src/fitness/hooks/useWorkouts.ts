import { useEffect, useState } from 'react'
import { getWorkouts } from '../api/fitnessApi'
import type { Workout } from '../types/fitness'

export default function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        setWorkouts(await getWorkouts())
      } catch {
        setError(true)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])
  return { workouts, loading, error }
}
