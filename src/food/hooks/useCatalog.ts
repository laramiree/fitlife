import { useEffect, useState } from 'react'
import { getCatalog } from '../api/catalog'
import type { Food, Recipe } from '../types/catalog'

export default function useCatalog() {
  const [rows, setRows] = useState<(Food | Recipe)[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    getCatalog()
      .then((data) => {
        if (active) setRows(data)
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [attempt])

  function retry() {
    setError(false)
    setLoading(true)
    setAttempt(attempt + 1)
  }
  return {
    foods: rows.filter((row) => row.type === 'food'),
    recipes: rows.filter((row) => row.type === 'recipe'),
    loading,
    error,
    retry,
  }
}
