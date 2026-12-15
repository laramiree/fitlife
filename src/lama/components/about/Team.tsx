import { useState } from 'react'
import Dialog from '../Dialog'
import { team } from '../../data/aboutData'
import Icon from '../../../components/ui/Icon'
import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'

export default function Team() {
  const [selected, setSelected] = useState('')
  const profile = team.find((person) => person.key === selected)
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <span className="block text-label-md text-primary uppercase tracking-wider">
            Clinical &amp; Performance Leadership
          </span>
          <h2 className="text-headline-lg max-[389px]:text-headline-lg-mobile text-on-surface mt-space-xs">
            Guided by Science, Driven by Empathy
          </h2>
          <p className="text-body-md text-on-surface-variant mt-space-sm">
            Our council blends elite sports medicine, clinical dietetics, and behavioral psychology to
            maintain uncompromised standards.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {team.map((person) => (
            <article
              key={person.key}
              className="bg-surface-container-lowest rounded-3xl p-space-md shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden mb-space-md shadow-inner">
                <img className="w-full h-full object-cover" src={person.image} alt={person.name} />
              </div>
              <span
                className={'px-space-md py-space-xs rounded-full text-label-md mb-space-xs ' + person.badge}
              >
                {person.role}
              </span>
              <h3 className="text-headline-sm">{person.name}</h3>
              <p className="text-body-sm text-secondary mt-space-xs mb-space-md">{person.description}</p>
              <div className="mt-auto w-full pt-space-xs flex justify-center gap-space-sm text-secondary">
                <button
                  onClick={() => setSelected(person.key)}
                  aria-label={'View profile of ' + person.name}
                  className="flex hover:text-primary"
                >
                  <Icon name="description" className="text-body-md!" />
                </button>
                <Link
                  to={paths.contact + '?member=' + person.key}
                  className="flex hover:text-primary"
                  aria-label={'Contact ' + person.name}
                >
                  <Icon name="mail" className="text-body-md!" />
                </Link>
              </div>
            </article>
          ))}
          {profile && (
            <Dialog title={profile.name} onClose={() => setSelected('')}>
              <img className="w-32 h-32 object-cover rounded-full" src={profile.image} alt={profile.name} />
              <h3 className="text-headline-sm">{profile.role}</h3>
              <p>{profile.description}</p>
              <Link className="font-semibold text-primary" to={paths.contact + '?member=' + profile.key}>
                Contact team member →
              </Link>
            </Dialog>
          )}
        </div>
      </div>
    </section>
  )
}
