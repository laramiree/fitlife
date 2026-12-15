import { Link } from 'react-router-dom'
import FitnessImage from '../FitnessImage'

export default function FitnessHero({ onAssess }: { onAssess: () => void }) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface via-surface to-surface-container-low py-space-xl md:py-margin-lg">
      <div className="max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter md:px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-7 flex flex-col gap-space-md z-10">
            <div className="inline-flex items-center gap-2 self-start bg-primary-fixed text-on-primary-fixed px-3.5 py-1.5 rounded-full text-label-md uppercase tracking-wider shadow-sm">
              <span className="material-symbols-outlined text-[16px]! filled">bolt</span>
              <span>Intelligent Conditioning Engine</span>
            </div>
            <h1 className="text-display-mobile sm:text-display font-extrabold text-on-surface tracking-tight leading-[1.1]">
              Transform Your <span className="text-primary-container">Movement</span>, Elevate Your Life.
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-xl">
              Experience progressive conditioning engineered for longevity. From functional bodyweight
              sequences to elite strength protocols, unlock sustainable routines backed by exercise
              physiology.
            </p>
            <div className="flex flex-wrap items-center gap-space-sm pt-2">
              <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm">
                <span className="material-symbols-outlined text-primary-container text-[20px]! filled">
                  fitness_center
                </span>
                <span className="text-label-lg text-on-surface">120+ Workouts</span>
              </div>
              <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm">
                <span className="material-symbols-outlined text-tertiary text-[20px]! filled">verified</span>
                <span className="text-label-lg text-on-surface">Expert Form Guides</span>
              </div>
              <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm">
                <span className="material-symbols-outlined text-on-secondary-container text-[20px]! filled">
                  home_pin
                </span>
                <span className="text-label-lg text-on-surface">Zero Gear to Full Gym</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-space-sm">
              <Link
                className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-label-lg px-8 py-3.5 rounded-full shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
                to="/fitness/plans"
              >
                <span>Browse Workout Plans</span>
                <span className="material-symbols-outlined text-[18px]!">arrow_forward</span>
              </Link>
              <button
                className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest hover:bg-surface-container text-on-surface text-label-lg px-7 py-3.5 rounded-full shadow-sm transition-all duration-200"
                type="button"
                onClick={onAssess}
              >
                <span className="material-symbols-outlined text-primary-container text-[18px]! filled">
                  psychology_alt
                </span>
                <span>Take Fitness Assessment</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-surface-container">
              <FitnessImage
                className="w-full h-full object-cover"
                name="cover"
                alt="Athlete training with battle ropes"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-surface/90 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[26px]! filled">ecg_heart</span>
                  </div>
                  <div>
                    <p className="text-label-md text-on-surface-variant">Daily Energy Burn</p>
                    <p className="text-headline-sm font-bold text-on-surface">
                      540 <span className="text-label-lg text-primary font-normal">kcal target met</span>
                    </p>
                  </div>
                </div>
                <div className="w-12 h-12">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-surface-container"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                    />
                    <path
                      className="text-primary-container"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeDasharray="82, 100"
                      strokeLinecap="round"
                      strokeWidth="3.5"
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div className="hidden sm:flex absolute -top-4 -right-4 bg-inverse-surface text-inverse-on-surface px-4 py-2.5 rounded-2xl shadow-xl items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse" />
              <span className="text-label-md font-medium">1,420 Active Today</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
