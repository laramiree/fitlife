import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from '../ui/Icon'
import { navGroups, paths } from './navigation'
import Brand from './Brand'

const circle =
  'size-10 rounded-full bg-surface-variant/10 hover:bg-surface-variant/20 text-inverse-on-surface flex items-center justify-center transition-colors'
const link = 'text-body-sm text-inverse-on-surface/70 hover:text-inverse-on-surface transition-colors'

export default function Footer() {
  const [message, setMessage] = useState('')
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setMessage('Link copied')
    } catch {
      setMessage(window.location.href)
    }
  }
  return (
    <footer className="w-full bg-inverse-surface text-inverse-on-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg pt-space-xl pb-space-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl mb-space-xl">
          <div className="lg:col-span-2 flex flex-col gap-space-md items-start">
            <Brand />
            <p className="text-body-md text-inverse-on-surface/70 max-w-sm">
              Empowering healthier lives through balanced nutrition, structured training, and smart meal
              planning.
            </p>
            <div className="flex items-center gap-space-md pt-space-xs">
              <span role="img" aria-label="Community" className={circle}>
                <Icon name="public" className="text-body-lg!" />
              </span>
              <Link to={paths.fitness} aria-label="Activity" className={circle}>
                <Icon name="bolt" className="text-body-lg!" />
              </Link>
              <button
                type="button"
                aria-label="Share"
                onClick={share}
                onBlur={() => setMessage('')}
                className={circle}
              >
                <Icon name="share" className="text-body-lg!" />
              </button>
              <span role="img" aria-label="Updates" className={circle}>
                <Icon name="notifications" className="text-body-lg!" />
              </span>
            </div>
            {message && (
              <span role="status" className="text-body-sm break-all">
                {message}
              </span>
            )}
          </div>
          {navGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-space-sm">
              <h2 className="text-headline-sm mb-space-xs">{group.label}</h2>
              <nav aria-label={group.label} className="flex flex-col gap-space-sm">
                {group.label === 'About & Support' && (
                  <Link to={paths.home} className={link}>
                    Home
                  </Link>
                )}
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end
                    className={({ isActive }) => (isActive ? 'text-body-sm text-primary-container' : link)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}
        </div>
        <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md text-inverse-on-surface/60 text-body-sm text-center md:text-left">
          <p>© 2025 FitLife Technologies Inc. All rights reserved.</p>
          <p className="text-inverse-on-surface/50 text-label-md">
            Empowering everyday physical conditioning
          </p>
        </div>
      </div>
    </footer>
  )
}
