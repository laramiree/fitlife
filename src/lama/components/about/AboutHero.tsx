import Icon from '../../../components/ui/Icon'

const stats = [
  { value: '500K+', label: 'Active Members' },
  { value: '1,200+', label: 'Nutritious Recipes' },
  { value: '98%', label: 'Goal Achievement' },
  { value: '50+', label: 'Certified Nutritionists' },
]
export default function AboutHero() {
  return (
    <section className="relative w-full bg-[#0F172A] text-inverse-on-surface overflow-hidden py-space-xl">
      <div className="absolute -top-36 -right-36 w-96 h-96 bg-primary-container/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-tertiary-container/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5 relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-space-xs px-margin py-space-xs rounded-full bg-surface-container-highest/20 text-primary-fixed backdrop-blur-sm mb-space-md shadow-xs">
          <Icon name="verified" className="text-label-lg! filled" />
          <span className="text-label-md tracking-wider uppercase">Who We Are &amp; Why We Exist</span>
        </div>
        <h1 className="text-display max-[389px]:text-display-mobile max-w-4xl tracking-tight text-white mb-space-md leading-tight">
          Empowering Every Body to Live a <span className="text-primary-container">Healthier, Stronger</span>{' '}
          Life
        </h1>
        <p className="text-body-lg text-inverse-on-surface/80 max-w-2xl mb-space-xl leading-relaxed">
          Founded on scientific rigor and human empathy, FitLife transforms daily fitness and nutrition habits
          into lifelong vitality.
        </p>
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-gutter mt-space-md pt-space-lg">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center p-space-md rounded-2xl bg-surface-container-highest/10 backdrop-blur-sm shadow-xs transition-transform hover:-translate-y-1"
            >
              <span className="text-metric-val text-primary-container tracking-tight">{stat.value}</span>
              <span className="text-label-lg text-inverse-on-surface/75 mt-space-xs">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
