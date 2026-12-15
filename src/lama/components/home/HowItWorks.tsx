import SectionTitle from '../SectionTitle'
import { steps } from '../../data/siteData'
import Icon from '../../../components/ui/Icon'

export default function HowItWorks() {
  return (
    <section className="w-full bg-surface py-space-xl relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5">
        <SectionTitle
          label="HOW IT WORKS"
          title="Simple, Science-Driven Steps to Success"
          text="Follow a frictionless framework engineered by sports physiologists and registered dietitians."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg relative">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative bg-surface-container-lowest rounded-3xl p-space-xl max-[389px]:p-6 md:max-lg:p-6 shadow-xs flex flex-col items-start"
            >
              <div className="flex items-center justify-between w-full mb-space-lg">
                <span
                  className={
                    'text-metric-val font-extrabold opacity-70 ' +
                    (step.number === '02' ? 'text-tertiary-container' : 'text-primary-container')
                  }
                >
                  {step.number}
                </span>
                <div
                  className={
                    'w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center ' +
                    (step.number === '02' ? 'text-tertiary' : 'text-primary')
                  }
                >
                  <Icon name={step.icon} className="text-2xl!" />
                </div>
              </div>
              <h3 className="text-headline-sm font-bold mb-space-sm">{step.title}</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">{step.text}</p>
              <div
                className={
                  'mt-space-lg pt-space-md border-t border-surface-container w-full flex items-center gap-2 ' +
                  (step.number === '02' ? 'text-tertiary' : 'text-primary')
                }
              >
                <Icon name={step.badgeIcon} className="text-base!" />
                <span className="text-label-md font-semibold">{step.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
