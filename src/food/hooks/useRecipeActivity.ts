import { useState } from 'react'
import type { Activity } from '../types/catalog'
export default function useRecipeActivity(planned: string[]) {
  const [activity, setActivity] = useState<Activity>({ logged: [], completed: [] })
  function toggle(list: keyof Activity, id: string) {
    const ids = activity[list]
    setActivity({ ...activity, [list]: ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id] })
  }

  const [saved, setSaved] = useState<string[]>([])
  function toggleSaved(id: string) {
    setSaved(saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id])
  }

  return { saved, toggleSaved, activity: { ...activity, planned }, toggle }
}
