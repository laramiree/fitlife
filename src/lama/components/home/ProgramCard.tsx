import { useState } from 'react'
import { Link } from 'react-router-dom'
import { paths } from '../../../components/layout/navigation'
import Icon from '../../../components/ui/Icon'
import Dialog from '../Dialog'
import type { Program } from '../../types/home'

type Props = {
  program: Program
  completed: string[]
  setCompleted: (items: string[]) => void
}

export default function ProgramCard({ program, completed, setCompleted }: Props) {
  const [open, setOpen] = useState(false)
  const featured = program.tag === 'Strength Training'
  const facts = [
    { label: 'Focus', value: program.focus },
    { label: 'Frequency', value: program.frequency },
    { label: 'Gear Needed', value: program.equipment },
  ]
  let badge = 'bg-primary-container/15 text-primary'
  if (featured) badge = 'bg-primary-container text-on-primary-container'
  if (program.tag === 'Home Workout') badge = 'bg-tertiary-container/20 text-tertiary'
  function toggle(session: string) {
    if (completed.includes(session)) setCompleted(completed.filter((item) => item !== session))
    else setCompleted([...completed, session])
  }
  return (
    <article
      className={
        'rounded-3xl p-space-lg transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden ' +
        (featured
          ? 'bg-inverse-surface text-inverse-on-surface shadow-xl hover:shadow-2xl'
          : 'bg-surface-container-lowest shadow-xs hover:shadow-xl')
      }
    >
      {featured && (
        <div className="absolute top-0 right-0 w-36 h-36 bg-primary-container/15 rounded-full blur-2xl pointer-events-none" />
      )}
      <div>
        <div className="flex items-center flex-wrap gap-1 justify-between mb-space-md">
          <span className={'px-3 py-1 rounded-full text-label-md font-bold ' + badge}>{program.tag}</span>
          <span
            className={
              'text-label-md flex items-center gap-1 ' +
              (featured ? 'text-inverse-on-surface/70' : 'text-on-surface-variant')
            }
          >
            <Icon name="calendar_month" className="text-sm!" />
            {program.weeks} Weeks
          </span>
        </div>
        <h3 className="text-headline-sm font-bold mb-space-xs">{program.name}</h3>
        <p
          className={
            'text-body-sm leading-relaxed mb-space-md ' +
            (featured ? 'text-inverse-on-surface/80' : 'text-on-surface-variant')
          }
        >
          {program.description}
        </p>
        <div
          className={
            'space-y-space-xs mb-space-lg p-space-md rounded-2xl ' +
            (featured ? 'bg-white/5 backdrop-blur-sm' : 'bg-surface-container-low')
          }
        >
          {facts.map((fact) => (
            <div key={fact.label} className="flex items-center justify-between gap-2 text-body-sm">
              <span className={featured ? 'text-inverse-on-surface/60' : 'text-on-surface-variant'}>
                {fact.label}
              </span>
              <span className="font-semibold text-right">{fact.value}</span>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={() => setOpen(true)}
        className={
          'w-full inline-flex items-center justify-center gap-2 text-label-lg py-3 rounded-full transition-all ' +
          (featured
            ? 'bg-primary-container hover:bg-primary-fixed text-on-primary-container shadow-md'
            : 'bg-surface-container hover:bg-primary-container hover:text-on-primary-container text-on-surface')
        }
      >
        {completed.length ? 'Continue Program' : 'Start Program'}{' '}
        <Icon name={featured ? 'bolt' : 'play_arrow'} className="text-base!" />
      </button>
      {open && (
        <Dialog title={program.name} onClose={() => setOpen(false)}>
          <p>
            {program.frequency} · {program.weeks} weeks
          </p>
          <h3 className="text-headline-sm">
            Weekly sessions · {completed.length}/{program.sessions.length}
          </h3>
          {program.sessions.map((session) => (
            <label key={session}>
              <input type="checkbox" checked={completed.includes(session)} onChange={() => toggle(session)} />
              {session}
            </label>
          ))}
          <Link className="font-semibold text-primary" to={paths.contact + '?topic=workouts'}>
            Ask about this program →
          </Link>
        </Dialog>
      )}
    </article>
  )
}
