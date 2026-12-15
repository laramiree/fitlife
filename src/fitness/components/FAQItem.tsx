import { useState } from 'react'

interface FAQProps {
  question: string
  answer: string
  initiallyOpen: boolean
}
export default function FAQItem({ question, answer, initiallyOpen }: FAQProps) {
  const [open, setOpen] = useState(initiallyOpen)
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm">
      <button
        aria-expanded={open}
        className="w-full flex items-center justify-between text-left text-label-lg font-bold text-on-surface faq-toggle"
        type="button"
        onClick={() => setOpen(!open)}
      >
        <span>{question}</span>
        <span className={'material-symbols-outlined transition-transform ' + (open ? 'rotate-180' : '')}>
          expand_more
        </span>
      </button>
      {open && <div className="faq-content mt-2 text-on-surface-variant text-body-sm">{answer}</div>}
    </div>
  )
}
