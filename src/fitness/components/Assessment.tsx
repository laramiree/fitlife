import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Assessment({ onClose }: { onClose: () => void }) {
  const [experience, setExperience] = useState('Beginner')
  const [gear, setGear] = useState('None')
  const [weeks, setWeeks] = useState('4')
  let tier = 'Beginner'
  if (experience !== 'Beginner' && gear !== 'None' && weeks !== '4') tier = 'Intermediate'
  if (experience === 'Advanced' && gear === 'Gym' && weeks === '12') tier = 'Advanced'

  return (
    <>
      <h2 className="text-headline-md">Find My Plan</h2>
      <label>
        Current fitness level
        <select value={experience} onChange={(e) => setExperience(e.target.value)}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </label>
      <label>
        Available equipment
        <select value={gear} onChange={(e) => setGear(e.target.value)}>
          <option>None</option>
          <option>Dumbbells</option>
          <option>Gym</option>
        </select>
      </label>
      <label>
        Training timeline
        <select value={weeks} onChange={(e) => setWeeks(e.target.value)}>
          <option value="4">4 weeks</option>
          <option value="8">8 weeks</option>
          <option value="12">12 weeks</option>
        </select>
      </label>
      <Link
        className="rounded-full bg-primary px-5 py-3 text-center text-white"
        onClick={onClose}
        to={'/fitness/plans?level=' + tier}
      >
        View recommended plan · {tier}
      </Link>
    </>
  )
}
