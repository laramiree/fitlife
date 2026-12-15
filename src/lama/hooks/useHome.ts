import { useEffect, useState } from 'react'
import { getHome } from '../api/homeApi'
import type { Recipe, Program } from '../types/home'

export default function useHome() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [programs, setPrograms] = useState<Program[]>([])
  const [status, setStatus] = useState('Loading')
  useEffect(() => {
    async function load() {
      try {
        const data = await getHome()
        setRecipes(data.recipes)
        setPrograms(data.programs)
        setStatus('')
      } catch {
        setStatus('Error')
      }
    }
    load()
  }, [])
  return { recipes, programs, status }
}
