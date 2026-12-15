import Icon from '../../../components/ui/Icon'
import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'

export default function Journey() {
  return (
    <section className="w-full bg-inverse-surface py-space-xl relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-container/20 via-transparent to-transparent opacity-40 pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-gutter-lg max-[389px]:px-5 text-center relative z-10 flex flex-col items-center">
        <span className="text-label-lg text-primary-fixed font-bold uppercase tracking-widest mb-space-xs">
          READY TO LEVEL UP?
        </span>
        <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-inverse-on-surface font-extrabold tracking-tight max-w-2xl">
          Start Your Healthy Journey Today
        </h2>
        <p className="text-body-lg text-inverse-on-surface/80 mt-space-sm max-w-xl leading-relaxed">
          Join thousands of members transforming their health with personalized workouts, nutritious recipes,
          and real science-backed support.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-space-md mt-space-lg w-full sm:w-auto">
          <Link
            className="inline-flex items-center justify-center gap-space-xs bg-primary-container hover:bg-primary-fixed text-on-primary-container text-label-lg px-8 py-4 rounded-full shadow-[0_12px_28px_-6px_rgba(34,197,94,0.45)] hover:shadow-[0_16px_32px_-6px_rgba(34,197,94,0.6)] transition-all duration-200 transform hover:-translate-y-0.5"
            to={paths.plans}
          >
            <span>Start Your Healthy Journey</span> <Icon name="arrow_forward" className="text-base!" />
          </Link>
          <Link
            className="inline-flex items-center justify-center gap-space-xs bg-transparent hover:bg-white/10 text-inverse-on-surface text-label-lg px-7 py-4 rounded-full border border-white/20 transition-all"
            to={paths.guide}
          >
            <Icon name="menu_book" className="text-base!" /> <span>Explore Nutrition Guide</span>
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-space-lg mt-space-lg text-inverse-on-surface/70 text-body-sm">
          <span className="flex items-center gap-1.5">
            <Icon name="check" className="text-primary-fixed text-base!" /> <span>Free 14-day trial</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="check" className="text-primary-fixed text-base!" />
            <span>No credit card required</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="check" className="text-primary-fixed text-base!" />
            <span>Cancel anytime in 1-click</span>
          </span>
        </div>
      </div>
    </section>
  )
}
