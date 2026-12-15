import { useEffect, useRef, type ReactNode } from 'react'
interface DialogProps {
  title: string
  children: ReactNode
  onClose: () => void
}
export default function Dialog({ title, children, onClose }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      aria-labelledby="dialog-title"
      className="m-auto max-h-[85vh] w-[92%] max-w-lg p-6 rounded-3xl text-on-surface shadow-xl backdrop:bg-inverse-surface/60"
    >
      <h2 id="dialog-title" className="text-headline-md mb-4">
        {title}
      </h2>
      <div className="flex flex-col gap-4">
        {children}
        <button
          onClick={onClose}
          className="rounded-full py-3 text-label-lg bg-surface-container hover:bg-surface-container-high"
        >
          Close
        </button>
      </div>
    </dialog>
  )
}
