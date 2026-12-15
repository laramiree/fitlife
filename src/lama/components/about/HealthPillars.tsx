import { pillars } from '../../data/aboutData'
import Icon from '../../../components/ui/Icon'
import { Link } from 'react-router-dom'

export default function HealthPillars() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl" id="pillars">
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl">
          <div>
            <span className="block text-label-md text-primary uppercase tracking-wider">Methodology</span>
            <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-on-surface mt-space-xs">
              Strategic Health Pillars
            </h2>
          </div>
          <p className="text-body-md text-on-surface-variant max-w-md mt-space-sm md:mt-0">
            Four interconnected systems engineered to remove friction, build capacity, and cultivate lasting
            physical resilience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="bg-surface-container-lowest rounded-3xl p-space-lg shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  className={
                    'w-12 h-12 rounded-2xl flex items-center justify-center mb-space-md ' +
                    (pillar.icon === 'monitoring'
                      ? 'bg-tertiary-container/20 text-tertiary'
                      : 'bg-primary-container/15 text-primary')
                  }
                >
                  <Icon name={pillar.icon} className="text-headline-sm! filled" />
                </div>
                <h3 className="text-headline-sm mb-space-xs">{pillar.title}</h3>
                <p className="text-body-sm text-on-surface-variant leading-relaxed">{pillar.text}</p>
              </div>
              <div className="flex pt-space-md mt-space-md">
                <Link
                  className={
                    'inline-flex items-center gap-1 text-label-md hover:underline ' +
                    (pillar.icon === 'monitoring' ? 'text-tertiary' : 'text-primary')
                  }
                  to={pillar.to}
                >
                  {pillar.label}
                  <Icon name="chevron_right" className="text-body-sm!" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
