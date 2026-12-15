import Icon from '../../../components/ui/Icon'
import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'

export default function AboutCta() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5 py-space-xl w-full">
      <div className="relative w-full rounded-3xl bg-[#0F172A] text-inverse-on-surface p-space-xl max-[389px]:p-6 md:p-20 overflow-hidden shadow-2xl">
        <div className="absolute -top-24 right-0 w-80 h-80 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-tertiary-container/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <span className="px-space-md py-space-xs rounded-full bg-surface-container-highest/20 text-primary-fixed text-label-md uppercase tracking-wider mb-space-md block w-fit">
            Start Your Transformation
          </span>
          <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-white mb-space-md tracking-tight">
            Join the Movement Today
          </h2>
          <p className="text-body-lg text-inverse-on-surface/80 mb-space-xl leading-relaxed">
            Unlock personalized workout curriculums, macro-balanced recipe engines, and supportive community
            challenges backed by our elite medical council.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md">
            <Link
              className="inline-flex items-center justify-center bg-primary-container hover:bg-primary-fixed-dim text-white text-label-lg px-margin-lg py-space-md rounded-full shadow-lg transition-transform hover:-translate-y-0.5 text-center"
              to={paths.fitness}
            >
              Explore Fitness <Icon name="bolt" className="ml-space-xs text-headline-sm!" />
            </Link>
            <Link
              className="inline-flex items-center justify-center bg-surface-container-highest/20 hover:bg-surface-container-highest/30 text-white text-label-lg px-margin-lg py-space-md rounded-full backdrop-blur-sm transition-colors text-center"
              to={paths.plans}
            >
              Explore Programs <Icon name="explore" className="ml-space-xs text-headline-sm!" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
