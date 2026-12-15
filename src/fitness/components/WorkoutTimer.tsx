import { useState, useEffect } from 'react'

interface TimerProps {
  duration: number
  onClose?: () => void
}

export default function WorkoutTimer({ duration, onClose }: TimerProps) {
  const [remaining, setRemaining] = useState(duration * 60)
  const [running, setRunning] = useState(false)
  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60
  const completed = remaining === 0
  let label = 'Start Clock'
  if (remaining < duration * 60) label = 'Resume'
  if (running) label = 'Pause'
  if (completed) label = 'Completed! Restart'

  useEffect(() => {
    if (!running || completed) return
    const timer = setInterval(() => setRemaining((previous) => Math.max(0, previous - 1)), 1000)
    return () => clearInterval(timer)
  }, [running, completed])

  function toggle() {
    if (completed) {
      setRemaining(duration * 60)
      setRunning(true)
    } else setRunning(!running)
  }
  return (
    <div
      className="flex rounded-lg bg-inverse-surface text-inverse-on-surface p-space-md shadow-xl flex-col md:flex-row items-center justify-between gap-space-md transition-all"
      id="interactive-tray"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-metric-val">
          <span className="material-symbols-outlined text-[28px]!">timer</span>
        </div>
        <div className="flex flex-col">
          <span className="text-label-md text-primary-fixed uppercase tracking-wider">
            Live Coaching Mode Ready
          </span>
          <span className="text-headline-md text-white font-bold" id="timer-display">
            {minutes < 10 ? '0' : ''}
            {minutes}:{seconds < 10 ? '0' : ''}
            {seconds} Remaining
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button
          className="px-5 py-2 rounded-full bg-primary-container text-on-primary text-label-lg hover:brightness-105 transition-all"
          id="timer-toggle-btn"
          type="button"
          onClick={toggle}
        >
          {label}
        </button>
        {onClose && (
          <button
            className="px-4 py-2 rounded-full bg-surface-container-high/20 hover:bg-surface-container-high/30 text-white text-label-lg transition-all"
            id="timer-dismiss-btn"
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        )}
      </div>
    </div>
  )
}
