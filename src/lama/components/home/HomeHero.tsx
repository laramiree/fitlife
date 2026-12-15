import Icon from '../../../components/ui/Icon'
import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'
import trainingImage from '../../assets/training.jpg'

export default function HomeHero() {
  return (
    <section className="relative w-full bg-inverse-surface text-inverse-on-surface overflow-hidden -mt-20 pt-28 pb-20 md:pb-28">
      <div className="absolute -top-32 -left-20 w-96 h-96 bg-primary-container/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[32rem] h-[32rem] bg-tertiary-container/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-space-md">
            <div className="inline-flex items-center gap-space-xs px-margin py-space-xs rounded-full bg-primary-container/15 text-primary-fixed border border-primary-container/30 shadow-inner">
              <Icon name="arrow_back_ios_new" className="text-sm! leading-none filled" />
              <span className="text-label-md uppercase tracking-wider font-bold">
                Your All-In-One Wellness Companion
              </span>
            </div>
            <h1 className="text-display max-[389px]:text-display-mobile text-inverse-on-surface leading-tight tracking-tight mt-space-xs">
              Transform Your Life with{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary-fixed via-primary-container to-tertiary-fixed">
                FitLife
              </span>
            </h1>
            <p className="text-body-lg text-inverse-on-surface/80 max-w-xl leading-relaxed">
              Empower your daily routine with science-backed nutrition guides, weekly meal planning, healthy
              recipes, and customized workout regimens designed for lasting results.
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-sm w-full sm:w-auto">
              <Link
                className="inline-flex items-center justify-center gap-space-xs bg-primary-container hover:bg-primary-fixed text-on-primary-container text-label-lg px-8 py-3.5 rounded-full shadow-[0_10px_25px_-5px_rgba(34,197,94,0.4)] hover:shadow-[0_14px_30px_-5px_rgba(34,197,94,0.55)] transition-all duration-200 transform hover:-translate-y-0.5"
                to={paths.plans}
              >
                <span>Start Your Journey</span> <Icon name="arrow_forward" className="text-base!" />
              </Link>
              <Link
                className="inline-flex items-center justify-center gap-space-xs bg-white/5 hover:bg-white/10 text-inverse-on-surface text-label-lg px-7 py-3.5 rounded-full backdrop-blur-md transition-all duration-200"
                to={paths.fitness}
              >
                <Icon name="explore" className="text-base!" /> <span>Explore Programs</span>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-space-md max-[389px]:gap-2 pt-space-lg w-full max-w-lg mt-space-xs">
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-primary-container mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Icon key={star} name="star" className="filled text-sm!" />
                  ))}
                </div>
                <span className="text-headline-sm text-inverse-on-surface font-bold">4.9 / 5</span>
                <span className="text-body-sm text-inverse-on-surface/60">50k+ Reviews</span>
              </div>
              <div className="flex flex-col">
                <span className="text-headline-sm text-inverse-on-surface font-bold">45,000+</span>
                <span className="text-body-sm text-inverse-on-surface/60">Active Members</span>
              </div>
              <div className="flex flex-col">
                <span className="text-headline-sm text-inverse-on-surface font-bold text-primary-fixed">
                  98%
                </span>
                <span className="text-body-sm text-inverse-on-surface/60">Goal Completion</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-space-lg lg:mt-0">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-visible">
              <div className="absolute inset-0 bg-linear-to-tr from-primary-container/20 to-tertiary-container/30 rounded-3xl blur-2xl transform scale-95"></div>
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl bg-surface-container-high/10">
                <img
                  src={trainingImage}
                  alt="Group training in a sunlit studio"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -top-4 -left-6 sm:-left-8 max-[389px]:-left-3 bg-inverse-surface/90 backdrop-blur-xl p-space-md rounded-2xl shadow-xl flex items-center gap-space-sm text-inverse-on-surface max-w-[210px] animate-pulse">
                <div className="w-10 h-10 rounded-xl bg-primary-container/20 text-primary-container flex items-center justify-center shrink-0">
                  <Icon name="local_fire_department" className="text-xl! filled" />
                </div>
                <div className="min-w-0">
                  <p className="text-label-md text-inverse-on-surface/70 uppercase">Daily Burn</p>
                  <p className="text-headline-sm text-inverse-on-surface font-bold leading-none">
                    640 <span className="text-xs font-normal text-primary-fixed">kcal</span>
                  </p>
                </div>
              </div>
              <div className="absolute top-1/2 -right-6 sm:-right-8 max-[389px]:-right-3 bg-inverse-surface/90 backdrop-blur-xl p-space-md rounded-2xl shadow-xl flex items-center gap-space-sm text-inverse-on-surface max-w-[230px]">
                <div className="w-10 h-10 rounded-xl bg-tertiary-container/20 text-tertiary-container flex items-center justify-center shrink-0">
                  <Icon name="restaurant" className="text-xl!" />
                </div>
                <div className="min-w-0">
                  <p className="text-label-md text-inverse-on-surface/70 truncate">Nutrition Plan</p>
                  <p className="text-body-sm text-inverse-on-surface font-bold leading-tight truncate">
                    Macro Bowl{' '}
                    <span className="text-primary-container text-xs block font-semibold">38g Protein</span>
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 left-6 sm:left-10 bg-inverse-surface/95 backdrop-blur-xl px-space-lg py-space-md rounded-2xl shadow-2xl flex items-center gap-space-md text-inverse-on-surface">
                <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                  <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-white/10"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                    ></path>
                    <path
                      className="text-primary-container"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeDasharray="100, 100"
                      strokeDashoffset="15"
                      strokeLinecap="round"
                      strokeWidth="3.5"
                    ></path>
                  </svg>
                  <Icon name="directions_walk" className="absolute text-primary-fixed text-base!" />
                </div>
                <div>
                  <span className="text-label-md text-primary-fixed font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span> Goal Achieved
                  </span>
                  <p className="text-headline-sm text-inverse-on-surface font-extrabold leading-none">
                    10,240 <span className="text-xs font-normal text-inverse-on-surface/60">Steps</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
