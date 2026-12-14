import { useEffect, useState } from 'react'
import { getNutrition } from '../api/nutritionApi'
import type { Nutrition } from '../types/nutrition'

export default function useNutrition(type: Nutrition['type']) {
  const [data, setData] = useState<Nutrition | null>(null)
  const [status, setStatus] = useState('Loading…')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    async function load() {
      try {
        const result = await getNutrition(type)
        if (active) {
          setData(result)
          setStatus(result ? '' : 'No data available yet.')
        }
      } catch {
        if (active) setStatus('Could not load this page. Please try again.')
      }
    }
    load()
    return () => {
      active = false
    }
  }, [type, attempt])
  function retry() {
    setStatus('Loading…')
    setAttempt(attempt + 1)
  }
  return { data, status, retry }
}
