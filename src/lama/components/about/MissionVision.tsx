import Icon from '../../../components/ui/Icon'

export default function MissionVision() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5 py-space-xl w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-xl items-stretch">
        <div className="bg-surface-container-lowest rounded-3xl p-space-xl max-[389px]:p-6 shadow-md flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-36 h-36 bg-primary-container/10 rounded-bl-full pointer-events-none"></div>
          <div>
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-low text-primary mb-space-lg">
              <Icon name="flag" className="text-body-md! filled" />
              <span className="text-label-md uppercase tracking-wider">Mission Statement</span>
            </div>
            <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-on-surface mb-space-md">
              Our Mission
            </h2>
            <p className="text-body-lg text-on-surface-variant leading-relaxed mb-space-lg">
              To democratize evidence-based fitness coaching, intuitive meal planning, and preventative
              lifestyle habits for students, working professionals, and families worldwide.
            </p>
            <div className="space-y-space-sm pt-space-xs">
              <div className="flex items-start gap-space-sm">
                <Icon name="check_circle" className="text-primary-container mt-0.5" />
                <p className="text-body-md text-on-surface">
                  <strong className="text-headline-sm">Empirical Rigor:</strong> Peer-reviewed guidelines
                  replace fitness myths.
                </p>
              </div>
              <div className="flex items-start gap-space-sm">
                <Icon name="check_circle" className="text-primary-container mt-0.5" />
                <p className="text-body-md text-on-surface">
                  <strong className="text-headline-sm">Universal Access:</strong> Workable formats built for
                  tight budgets and full calendars.
                </p>
              </div>
              <div className="flex items-start gap-space-sm">
                <Icon name="check_circle" className="text-primary-container mt-0.5" />
                <p className="text-body-md text-on-surface">
                  <strong className="text-headline-sm">Sustainable Habit Loops:</strong> Behavioral
                  reinforcement that makes progress effortless.
                </p>
              </div>
            </div>
          </div>
          <a
            href="#pillars"
            className="mt-space-lg pt-space-md flex items-center justify-between text-secondary"
          >
            <span className="text-label-md">01 / FOUNDATION</span>
            <Icon name="arrow_forward" className="text-headline-sm! text-primary-container" />
          </a>
        </div>
        <div className="bg-surface-container-lowest rounded-3xl p-space-xl max-[389px]:p-6 shadow-md flex flex-col justify-between relative overflow-hidden group hover:shadow-xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-36 h-36 bg-tertiary-container/10 rounded-bl-full pointer-events-none"></div>
          <div>
            <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-low text-tertiary mb-space-lg">
              <Icon name="visibility" className="text-body-md! filled" />
              <span className="text-label-md uppercase tracking-wider">Future Horizon</span>
            </div>
            <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-on-surface mb-space-md">
              Our Vision
            </h2>
            <p className="text-body-lg text-on-surface-variant leading-relaxed mb-space-lg">
              A world where sustainable health is accessible, joyful, and measurable, breaking down fleeting
              fads through transparent sports physiology and mindful nourishment.
            </p>
            <div className="space-y-space-sm pt-space-xs">
              <div className="flex items-start gap-space-sm">
                <Icon name="insights" className="text-tertiary-container mt-0.5" />
                <p className="text-body-md text-on-surface">
                  <strong className="text-headline-sm">No Dogma:</strong> Nutrition personalized to your
                  genetic and lifestyle reality.
                </p>
              </div>
              <div className="flex items-start gap-space-sm">
                <Icon name="insights" className="text-tertiary-container mt-0.5" />
                <p className="text-body-md text-on-surface">
                  <strong className="text-headline-sm">Predictive Longevity:</strong> Tracking physiological
                  markers to add vibrant decades to life.
                </p>
              </div>
              <div className="flex items-start gap-space-sm">
                <Icon name="insights" className="text-tertiary-container mt-0.5" />
                <p className="text-body-md text-on-surface">
                  <strong className="text-headline-sm">Connected Care:</strong> Bridging the gap between
                  fitness trackers and everyday choices.
                </p>
              </div>
            </div>
          </div>
          <a
            href="#vitality"
            className="mt-space-lg pt-space-md flex items-center justify-between text-secondary"
          >
            <span className="text-label-md">02 / DESTINATION</span>
            <Icon name="arrow_forward" className="text-headline-sm! text-tertiary-container" />
          </a>
        </div>
      </div>
    </section>
  )
}
