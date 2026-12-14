import { useEffect, useRef, type ReactNode } from 'react'

interface DialogProps {
  children: ReactNode
  onClose: () => void
}

export default function FitnessDialog({ children, onClose }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      className="rounded-3xl p-6 w-[min(92%,32rem)] text-on-surface shadow-xl"
    >
      <div className="flex flex-col gap-4">
        {children}
        <button className="rounded-full bg-surface-container py-3 text-label-lg" onClick={onClose}>
          Close
        </button>
      </div>
    </dialog>
  )
}
