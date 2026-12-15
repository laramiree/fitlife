import type { Macros } from '../../types/nutrition'
import MacroTool from './MacroTool'
import { useState } from 'react'
import Icon from '../../../components/ui/Icon'

function GuideCta({ onTargets }: { onTargets: (targets: Macros) => void }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="w-full max-w-[1280px] mx-auto px-gutter-sm md:px-gutter-lg pb-margin-lg">
      <div className="w-full bg-inverse-surface text-on-primary rounded-xl p-space-lg md:p-space-xl relative overflow-hidden flex flex-col xl:flex-row items-center justify-between gap-space-lg shadow-float">
        <div className="absolute -left-12 -top-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col gap-space-sm max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-space-xs bg-primary-container/20 px-space-sm py-space-xs rounded-full self-start">
            <Icon name="calculate" className="text-primary-container text-body-sm!" />
            <span className="text-label-md text-primary-container uppercase font-semibold">
              FitLife Metabolic Engine
            </span>
          </div>
          <h2 className="text-headline-lg-mobile min-[380px]:text-headline-lg font-bold text-on-primary">
            Calculate Your Custom Macro &amp; Calorie Targets
          </h2>
          <p className="text-body-md text-secondary-fixed-dim">
            Plug in your current biometrics, weekly training volume, and body composition targets to generate
            your personalized clinical meal matrix.
          </p>
        </div>

        <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm relative z-10 flex-shrink-0">
          <div className="bg-surface-container-high/10 rounded-full px-space-md py-space-sm flex items-center justify-between gap-space-md">
            <div className="flex flex-col">
              <span className="text-label-md text-secondary-fixed-dim uppercase">Standard Baseline</span>
              <span className="text-headline-sm font-bold text-primary-fixed">2,450 kcal / day</span>
            </div>
            <Icon name="tune" className="text-primary-container" />
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="bg-primary-container text-on-primary text-label-lg rounded-full px-gutter py-space-md hover:brightness-110 active:scale-95 transition-all shadow-float flex items-center justify-center gap-space-xs"
          >
            <span>Launch FitLife Macro Tool</span>
            <Icon name="arrow_forward" className="text-body-md!" />
          </button>
        </div>
      </div>
      {open && <MacroTool onTargets={onTargets} onClose={() => setOpen(false)} />}
    </section>
  )
}

export default GuideCta
