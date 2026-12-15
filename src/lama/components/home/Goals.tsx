import type { HomeProgress } from '../../hooks/useHomeProgress'
import SectionTitle from '../SectionTitle'
import { goals } from '../../data/siteData'
import Icon from '../../../components/ui/Icon'

export default function Goals({ progress }: { progress: HomeProgress }) {
  const { selectedGoal, setSelectedGoal } = progress
  return (
    <section className="w-full bg-surface-container-low py-space-xl" id="goals">
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5">
        <SectionTitle
          label="Tailored for Your Personal Evolution"
          title="Choose Your Goal"
          text="Select your primary focus area and let our intelligent algorithm configure an optimal pathway calibrated for your daily reality."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {goals.map((goal) => (
            <article
              key={goal.title}
              className="group bg-surface-container-lowest rounded-3xl p-space-lg shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden"
            >
              <div
                className={
                  'absolute top-0 right-0 w-24 h-24 rounded-bl-full pointer-events-none transition-colors ' +
                  goal.corner
                }
              />
              <div>
                <div
                  className={
                    'w-14 h-14 rounded-2xl flex items-center justify-center mb-space-md group-hover:scale-110 transition-transform ' +
                    goal.color
                  }
                >
                  <Icon name={goal.icon} className="text-2xl!" />
                </div>
                <h3 className="text-headline-sm text-on-surface font-bold mb-space-xs">{goal.title}</h3>
                <p className="text-body-sm text-on-surface-variant leading-relaxed mb-space-md">
                  {goal.text}
                </p>
              </div>
              <div>
                <div className="bg-surface-container px-space-sm py-1.5 rounded-full mb-space-md flex items-center gap-1.5">
                  <span className={'w-2 h-2 rounded-full ' + goal.dot} />
                  <span className={'text-label-md font-semibold ' + goal.label}>{goal.badge}</span>
                </div>
                <button
                  aria-pressed={selectedGoal === goal.title}
                  onClick={() => setSelectedGoal(selectedGoal === goal.title ? '' : goal.title)}
                  className="flex items-center gap-space-xs text-label-lg text-primary group-hover:text-primary-container font-bold transition-colors"
                >
                  {selectedGoal === goal.title ? 'Selected' : 'Select Goal'}
                  <Icon
                    name={selectedGoal === goal.title ? 'check' : 'arrow_forward'}
                    className="text-base! group-hover:translate-x-1 transition-transform"
                  />
                </button>
                {selectedGoal === goal.title && (
                  <a href={goal.target} className="block mt-3 underline text-body-sm text-primary">
                    Explore your next step
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
