import { useState } from 'react'

export default function TrainingMax() {
  const [weight, setWeight] = useState('')
  const [reps, setReps] = useState('')
  const count = Number(reps)
  const valid = Number(weight) > 0 && Number.isInteger(count) && count >= 1 && count <= 10
  const estimate = Number(weight) / (1.0278 - 0.0278 * count)

  return (
    <>
      <h2 className="text-headline-md">Calculate Training Maxes</h2>
      <p>Brzycki estimate = weight ÷ (1.0278 − 0.0278 × reps)</p>
      <label>
        Weight lifted (kg)
        <input
          type="number"
          min="0.01"
          step="any"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </label>
      <label>
        Repetitions (1–10)
        <input type="number" min="1" max="10" value={reps} onChange={(e) => setReps(e.target.value)} />
      </label>
      <output className="text-primary font-bold">
        {valid
          ? 'Estimated 1RM — ' + estimate.toFixed(1) + ' kg'
          : 'Enter a positive weight and 1–10 whole repetitions.'}
      </output>
    </>
  )
}
