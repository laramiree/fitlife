import { useEffect, useRef, type ReactNode } from 'react'
import Icon from '../../components/ui/Icon'

type Props = { title: string; heading?: ReactNode; onClose: () => void; children: ReactNode }

export default function Dialog({ title, heading, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-3rem)] max-w-lg overflow-y-auto rounded-lg bg-white text-on-surface shadow-2xl backdrop:bg-inverse-surface/80 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-space-md p-space-lg">
        <div className="flex items-start justify-between gap-2">
          <div>
            {heading}
            <h2 className="text-headline-md">{title}</h2>
          </div>
          <button
            aria-label="Close"
            className="grid size-8 text-secondary hover:text-on-surface transition-colors shrink-0 place-items-center rounded-full bg-surface-container hover:bg-surface-container-high"
            onClick={onClose}
          >
            <Icon name="close" className="text-[18px]!" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
