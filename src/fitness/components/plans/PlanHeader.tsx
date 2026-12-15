interface PlanHeaderProps {
  level: string
  onSelect: (level: string) => void
}

export default function PlanHeader({ level, onSelect }: PlanHeaderProps) {
  return (
    <div className="relative w-full max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter-lg pt-12 pb-8 overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-tertiary-container/15 rounded-full blur-2xl pointer-events-none -z-10" />
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-label-md mb-3">
            <span className="w-2 h-2 rounded-full bg-primary-container" />
            Periodized Training Architectures
          </div>
          <h1 className="text-headline-lg-mobile sm:text-headline-lg text-on-surface tracking-tight">
            Structured Weekly <span className="text-emerald-500 font-extrabold">Workout Plans</span>
          </h1>
          <p className="text-body-lg text-secondary mt-3 leading-relaxed">
            Science-backed, progressive weekly schedules curated for every fitness level. Build consistent
            habits with balanced strength, cardiovascular endurance, and dedicated recovery days.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-surface-container-lowest p-2 rounded-2xl shadow-sm self-start md:self-auto">
          <div className="px-4 py-2 text-center">
            <div className="text-headline-sm text-on-surface">3</div>
            <div className="text-label-md text-secondary">Tiers</div>
          </div>
          <div className="w-px h-8 bg-surface-container" />
          <div className="px-4 py-2 text-center">
            <div className="text-headline-sm text-primary-container">100%</div>
            <div className="text-label-md text-secondary">Periodized</div>
          </div>
          <div className="w-px h-8 bg-surface-container" />
          <div className="px-4 py-2 text-center">
            <div className="text-headline-sm text-on-surface">Science</div>
            <div className="text-label-md text-secondary">Validated</div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 pb-8">
        {['All', 'Beginner', 'Intermediate', 'Advanced'].map((tier) => (
          <button
            key={tier}
            aria-pressed={tier === level}
            className={
              tier === level
                ? 'filter-btn px-5 py-2.5 rounded-full text-label-lg transition-all shadow-sm bg-inverse-surface text-inverse-on-surface'
                : 'filter-btn px-5 py-2.5 rounded-full text-label-lg transition-all bg-surface-container-low text-secondary hover:text-on-surface hover:bg-surface-container'
            }
            onClick={() => onSelect(tier)}
          >
            {tier} {tier === 'All' ? 'Plans' : 'Tier'}
          </button>
        ))}
      </div>
    </div>
  )
}
