import { useState } from 'react'
import { Link } from 'react-router-dom'
import FitnessDialog from '../FitnessDialog'
import Assessment from '../Assessment'

const sleepDescription =
  'Human growth hormone (HGH) releases predominantly in deep Slow-Wave Sleep (stages 3 & 4). Aim for 7.5 to 9 hours nightly to synthesize myofibrillar protein and restore central nervous system readiness.'

export default function PlanResources() {
  const [panel, setPanel] = useState('')

  function close() {
    setPanel('')
  }

  return (
    <>
      <div className="w-full max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter-lg py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-label-md mb-2">
            <span className="material-symbols-outlined text-[16px] text-primary">healing</span>
            The Recovery Foundation
          </div>
          <h2 className="text-headline-lg-mobile sm:text-headline-lg text-on-surface tracking-tight">
            Training Is Only Half the Equation
          </h2>
          <p className="text-body-md text-secondary mt-2">
            Muscle adaptation and aerobic capacity improvements occur during deliberate rest windows. Maximize
            your results with our integrated health pillars.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col bg-surface-container-lowest rounded-3xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-secondary-container/50 text-secondary flex items-center justify-center mb-5">
              <span className="material-symbols-outlined text-[26px]">bedtime</span>
            </div>
            <h3 className="text-headline-sm text-on-surface mb-2">Sleep & Muscle Repair</h3>
            <p className="text-body-md text-secondary leading-relaxed mb-4">{sleepDescription}</p>
            <div className="mt-auto pt-4 flex items-center justify-between">
              <span className="text-label-md text-secondary">Target: 8+ Hours</span>
              <button
                className="inline-flex items-center gap-1 text-label-lg text-primary hover:underline cursor-pointer"
                onClick={() => setPanel('sleep')}
              >
                Sleep Protocols <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="flex flex-col bg-surface-container-lowest rounded-3xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-primary-container/20 text-on-primary-container flex items-center justify-center mb-5">
              <span className="material-symbols-outlined text-[26px]">restaurant_menu</span>
            </div>
            <h3 className="text-headline-sm text-on-surface mb-2">Nutrition Synergy</h3>
            <p className="text-body-md text-secondary leading-relaxed mb-4">
              Synchronize your macronutrients with training demands. High-carbohydrate replenishment fuels
              glycolytic HIIT sessions, while adequate leucine-rich proteins spark Muscle Protein Synthesis
              (MPS).
            </p>
            <div className="mt-auto pt-4 flex items-center justify-between">
              <button
                className="inline-flex items-center gap-1 text-label-lg text-primary hover:underline"
                onClick={() => setPanel('meals')}
              >
                Weekly Meal Planner{' '}
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
              <button
                className="text-label-md text-secondary hover:text-on-surface"
                onClick={() => setPanel('guide')}
              >
                Guide
              </button>
            </div>
          </div>
          <div className="flex flex-col bg-surface-container-lowest rounded-3xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-tertiary-container/30 text-on-tertiary-container flex items-center justify-center mb-5">
              <span className="material-symbols-outlined text-[26px]">self_improvement</span>
            </div>
            <h3 className="text-headline-sm text-on-surface mb-2">Active Recovery Principles</h3>
            <p className="text-body-md text-secondary leading-relaxed mb-4">
              Light movement drives microvascular blood circulation to clear metabolic byproducts without
              inducing systemic fatigue. Zone 1 walking, mobility flows, and gentle swimming optimize tissue
              elasticity.
            </p>
            <div className="mt-auto pt-4 flex items-center justify-between">
              <span className="text-label-md text-secondary">Cadence: 2x/Week</span>
              <Link
                className="inline-flex items-center gap-1 text-label-lg text-primary hover:underline"
                to="/fitness"
              >
                Explore Exercises <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <AssessmentBanner onAssess={() => setPanel('assessment')} />
      {panel && (
        <FitnessDialog onClose={close}>
          {panel === 'assessment' && <Assessment onClose={close} />}
          {panel === 'sleep' && (
            <>
              <h2 className="text-headline-md">Sleep & Muscle Repair</h2>
              <p>{sleepDescription}</p>
            </>
          )}
          {(panel === 'meals' || panel === 'guide') && (
            <>
              <h2 className="text-headline-md">
                {panel === 'meals' ? 'Weekly Meal Planner' : 'Nutrition Guide'}
              </h2>
              <p>This section is not available yet.</p>
              <Link to="/" className="text-primary font-bold">
                Visit Healthy Food →
              </Link>
            </>
          )}
        </FitnessDialog>
      )}
    </>
  )
}

function AssessmentBanner({ onAssess }: { onAssess: () => void }) {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter-lg pb-20">
      <div className="relative rounded-3xl bg-inverse-surface text-inverse-on-surface p-8 md:p-12 overflow-hidden shadow-xl">
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 -bottom-24 w-72 h-72 rounded-full bg-tertiary-container/20 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface/10 backdrop-blur-md text-primary-fixed text-label-md mb-4">
              <span className="material-symbols-outlined text-[16px]">psychology</span>
              Custom Assessment
            </div>
            <h2 className="text-headline-lg-mobile sm:text-headline-lg text-inverse-on-surface tracking-tight mb-3">
              Unsure which plan is right for you?
            </h2>
            <p className="text-body-lg text-inverse-on-surface/80 leading-relaxed">
              Take our 2-minute fitness questionnaire to find your optimal starting point based on current
              stamina, available equipment, and target timeline.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
            <button
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary-container hover:bg-primary-container/90 text-on-primary text-label-lg font-bold shadow-md hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              onClick={onAssess}
            >
              <span>Find My Plan</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
            <Link
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-surface/10 hover:bg-surface/20 text-inverse-on-surface text-label-lg transition-colors text-center"
              to="/fitness"
            >
              Explore Exercise Library
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
