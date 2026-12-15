const pillars = [
  {
    title: 'Cardiovascular Health',
    icon: 'cardiology',
    iconClass:
      'w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed mb-space-md group-hover:scale-105 transition-transform',
    description:
      'Optimizes VO2 max and endothelial elasticity. Programmed intervals promote mitochondrial density while reducing resting arterial strain over sustained timelines.',
    focus: 'Zone 2 to High-Intensity Intervals',
    focusIcon: 'trending_up',
  },
  {
    title: 'Functional Strength',
    icon: 'exercise',
    iconClass:
      'w-14 h-14 rounded-2xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-space-md group-hover:scale-105 transition-transform',
    description:
      'Targets compound kinetic chains rather than isolated vanity movements. Reinforces skeletal mineral density, metabolic rate, and resilient rotational stability.',
    focus: 'Hypertrophy & Kinetic Chains',
    focusIcon: 'fitness_center',
  },
  {
    title: 'Daily Mobility & Recovery',
    icon: 'self_improvement',
    iconClass:
      'w-14 h-14 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed mb-space-md group-hover:scale-105 transition-transform',
    description:
      'Prevents capsular impingement and chronic myofascial tight spots. Restores deep parasympathetic equilibrium through intentional joint articulations.',
    focus: 'Range of Motion & Soft Tissue',
    focusIcon: 'accessibility_new',
  },
]

export default function HealthPillars() {
  return (
    <section className="w-full py-margin-lg bg-surface-container-lowest">
      <div className="max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter md:px-gutter-lg">
        <div className="text-center max-w-2xl mx-auto mb-gutter-lg">
          <span className="text-label-md uppercase tracking-wider text-primary font-bold">
            Scientific Methodology
          </span>
          <h2 className="text-headline-lg-mobile sm:text-headline-lg font-bold text-on-surface mt-1">
            Foundational Pillars of Health
          </h2>
          <p className="text-body-md text-on-surface-variant mt-2">
            Effective physical conditioning extends far beyond fatigue. Our curriculum balances metabolic
            power, neuromuscular adaptation, and tissue resilience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-surface p-space-lg rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group"
            >
              <div>
                <div className={pillar.iconClass}>
                  <span className="material-symbols-outlined text-[28px]! filled">{pillar.icon}</span>
                </div>
                <h3 className="text-headline-sm font-bold text-on-surface">{pillar.title}</h3>
                <p className="text-body-md text-on-surface-variant mt-space-xs">{pillar.description}</p>
              </div>
              <div className="mt-space-md pt-space-sm flex items-center gap-2 text-primary text-label-lg">
                <span>{pillar.focus}</span>
                <span className="material-symbols-outlined text-[16px]!">{pillar.focusIcon}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
