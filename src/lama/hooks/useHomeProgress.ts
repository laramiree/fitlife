import { useState } from 'react'

export default function useHomeProgress() {
  const [selectedGoal, setSelectedGoal] = useState('')
  const [water, setWater] = useState(0)
  const [moved, setMoved] = useState(false)
  const [sessions, setSessions] = useState<Record<string, string[]>>({})

  function setCompleted(id: string, completed: string[]) {
    setSessions({ ...sessions, [id]: completed })
  }

  return { selectedGoal, setSelectedGoal, water, setWater, moved, setMoved, sessions, setCompleted }
}

export type HomeProgress = ReturnType<typeof useHomeProgress>
