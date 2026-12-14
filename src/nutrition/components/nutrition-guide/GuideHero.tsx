import Icon from '../../../components/ui/Icon'

const quickNav = [
  { label: 'The Balanced Plate', href: '#balanced-plate' },
  { label: 'Proteins', href: '#pillar-proteins' },
  { label: 'Carbohydrates', href: '#pillar-carbs' },
  { label: 'Healthy Fats', href: '#pillar-fats' },
  { label: 'Fiber', href: '#pillar-fiber' },
  { label: 'Vitamins & Minerals', href: '#pillar-micros' },
  { label: 'Hydration', href: '#pillar-hydration' },
  { label: 'Timing Blueprint', href: '#metabolic-timing' },
]

function GuideHero() {
  return (
    <section className="w-full bg-inverse-surface text-on-primary py-margin-lg px-gutter-sm md:px-gutter-lg relative overflow-hidden">
      <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-16 bottom-0 w-80 h-80 bg-tertiary-container/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto w-full flex flex-col gap-space-lg relative z-10">
        <div className="flex flex-col items-start gap-space-sm max-w-3xl">
          <div className="inline-flex items-center gap-space-xs bg-primary-container/20 px-gutter-sm py-space-xs rounded-full">
            <Icon name="verified" className="nutrition-filled text-primary-container text-body-sm!" />
            <span className="text-label-md text-primary-container tracking-wider uppercase font-semibold">
              Clinical &amp; Evidence-Based Education
            </span>
          </div>

          <h1 className="text-headline-lg-mobile min-[380px]:text-headline-lg font-bold text-on-primary tracking-tight">
            The FitLife Science-Backed Nutrition Guide
          </h1>

          <p className="text-body-lg text-secondary-fixed-dim">
            Understand the macronutrients, micronutrients, fiber dynamics, and hydration principles that fuel
            physical vitality and metabolic health.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-space-xs pt-space-xs">
          <span className="text-label-md uppercase text-secondary-fixed-dim tracking-wider mr-space-xs">
            Quick Nav:
          </span>
          {quickNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-gutter-sm py-space-xs rounded-full bg-surface-container-high/10 text-on-primary text-label-lg hover:bg-primary-container hover:text-on-primary transition-all"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GuideHero
