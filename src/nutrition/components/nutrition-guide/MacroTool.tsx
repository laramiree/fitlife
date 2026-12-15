import type { Macros } from '../../types/nutrition'
import { useState } from 'react'
import { paths } from '../../../components/layout/navigation'
import { Link } from 'react-router-dom'
import Dialog from '../Dialog'

export default function MacroTool({
  onClose,
  onTargets,
}: {
  onClose: () => void
  onTargets: (targets: Macros) => void
}) {
  const [kcal, setKcal] = useState(2450)
  const [protein, setProtein] = useState(30)
  const [carbs, setCarbs] = useState(40)
  const fats = 100 - protein - carbs
  const valid = Number.isFinite(kcal * 100) && kcal > 0 && protein > 0 && carbs > 0 && fats > 0
  const targets = {
    kcal,
    protein: Math.round((kcal * protein) / 400),
    carbs: Math.round((kcal * carbs) / 400),
    fats: Math.round((kcal * fats) / 900),
  }
  return (
    <Dialog title="FitLife Macro Tool" onClose={onClose}>
      <p className="text-body-sm text-secondary">
        Enter your daily calorie goal and preferred split. Remaining calories go to fats. Protein and carbs
        provide 4 kcal per gram and fat provides 9.
      </p>
      <label>
        Daily calories
        <input
          type="number"
          min="1"
          className="mt-1 w-full rounded-2xl p-3 bg-surface-container-low"
          value={kcal || ''}
          onChange={(e) => setKcal(Number(e.target.value))}
        />
      </label>
      <div className="flex gap-3">
        <label>
          Protein %
          <input
            type="number"
            min="1"
            max="99"
            className="mt-1 w-full rounded-2xl p-3 bg-surface-container-low"
            value={protein || ''}
            onChange={(e) => setProtein(Number(e.target.value))}
          />
        </label>
        <label>
          Carbs %
          <input
            type="number"
            min="1"
            max="99"
            className="mt-1 w-full rounded-2xl p-3 bg-surface-container-low"
            value={carbs || ''}
            onChange={(e) => setCarbs(Number(e.target.value))}
          />
        </label>
      </div>
      {valid ? (
        <>
          <p role="status" className="text-primary font-bold">
            Protein {targets.protein}g · Carbs {targets.carbs}g · Fats {targets.fats}g ({fats}%)
          </p>
          <Link
            to={paths.planner}
            onClick={() => onTargets(targets)}
            className="text-center bg-primary text-white rounded-full py-3"
          >
            Use targets in Meal Planner
          </Link>
        </>
      ) : (
        <p role="alert" className="text-error">
          Enter positive values and leave room for fats.
        </p>
      )}
    </Dialog>
  )
}
