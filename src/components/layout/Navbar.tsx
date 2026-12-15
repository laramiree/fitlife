import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from '../ui/Icon'
import Brand from './Brand'
import { navGroups, paths } from './navigation'

const idle = 'px-3 text-[#cbd5e1] hover:text-white hover:bg-white/5'
const active = 'px-4 bg-[#10b981] text-white shadow-sm'
const explore =
  'items-center justify-center bg-[#10b981] hover:bg-[#059669] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition shadow-sm'
const panel = 'bg-[#0F172A]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl'

export default function Navbar() {
  const { pathname } = useLocation()
  function currentGroup(group: (typeof navGroups)[number]) {
    return group.items.some((item) => pathname === item.to || pathname.startsWith(item.to + '/'))
  }
  const [open, setOpen] = useState('')
  const [mobile, setMobile] = useState(false)
  const header = useRef<HTMLElement>(null)
  function close() {
    setOpen('')
    setMobile(false)
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (e.target instanceof Node && !header.current?.contains(e.target)) close()
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  function links(group: (typeof navGroups)[number]) {
    return group.items.map((item) => (
      <NavLink
        key={item.to}
        to={item.to}
        end={
          item.to !== paths.recipes &&
          !(item.to === paths.fitness && pathname.startsWith(paths.fitness + '/workouts/'))
        }
        onClick={close}
        className={({ isActive }) =>
          'px-3 py-2 text-sm rounded-xl transition-colors ' +
          (isActive
            ? 'text-[#34d399] font-semibold bg-[#10b981]/20'
            : 'text-[#cbd5e1] hover:text-white hover:bg-white/10')
        }
      >
        {item.label}
      </NavLink>
    ))
  }
  return (
    <header
      ref={header}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A] border-b border-white/10 shadow-md backdrop-blur-md"
    >
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between gap-4">
        <Brand onClick={close} />
        <nav aria-label="Main" className="hidden lg:flex items-center gap-1 xl:gap-2">
          <NavLink
            end
            to={paths.home}
            onClick={close}
            className={({ isActive }) =>
              'py-1.5 text-sm font-medium transition-colors rounded-full ' + (isActive ? active : idle)
            }
          >
            Home
          </NavLink>
          {navGroups.map((group, index) => {
            const expanded = open === group.label
            const current = currentGroup(group)
            return (
              <div
                key={group.label}
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setOpen(group.label)
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') setOpen('')
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setOpen('')
                }}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={'nav-' + index}
                  onClick={(e) => {
                    if (!expanded || e.detail === 0 || !window.matchMedia('(hover: hover)').matches)
                      setOpen(expanded ? '' : group.label)
                  }}
                  className={
                    'flex items-center gap-1.5 py-1.5 font-medium text-sm rounded-full transition-colors ' +
                    (current ? active : idle)
                  }
                >
                  {group.label}
                  <Icon
                    name="expand_more"
                    className={
                      'text-[16px]! transition-transform duration-200 ' + (expanded ? 'rotate-180' : '')
                    }
                  />
                </button>
                <div
                  id={'nav-' + index}
                  className={
                    'absolute top-full pt-2 z-50 transition-opacity duration-200 ' +
                    group.menu +
                    (expanded ? ' visible opacity-100' : ' invisible opacity-0')
                  }
                >
                  <div className={panel + ' flex flex-col gap-1'}>{links(group)}</div>
                </div>
              </div>
            )
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link to={paths.fitness} onClick={close} className={'hidden sm:inline-flex ' + explore}>
            Explore Fitness
          </Link>
          <button
            aria-label="Toggle navigation"
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            className="lg:hidden size-9 rounded-xl bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors"
            onClick={() => setMobile(!mobile)}
          >
            <Icon name={mobile ? 'close' : 'menu'} className="text-xl!" />
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!mobile}
        className={
          'lg:hidden absolute inset-x-4 top-full mt-2 max-h-[calc(100dvh-104px)] overflow-y-auto text-white ' +
          panel
        }
      >
        <NavLink
          end
          to={paths.home}
          onClick={close}
          className={({ isActive }) =>
            'block px-3 py-2 text-sm rounded-xl ' +
            (isActive ? 'text-[#34d399] font-semibold bg-[#10b981]/20' : 'font-medium')
          }
        >
          Home
        </NavLink>
        {navGroups.map((group) => (
          <div className="flex flex-col gap-1" key={group.label}>
            <h2
              className={
                'px-3 pt-3 pb-1 text-sm font-semibold ' +
                (currentGroup(group) ? 'text-[#34d399]' : 'text-white')
              }
            >
              {group.label}
            </h2>
            {links(group)}
          </div>
        ))}
        <Link to={paths.fitness} onClick={close} className={'flex sm:hidden mt-2 ' + explore}>
          Explore Fitness
        </Link>
      </nav>
    </header>
  )
}
