import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { team } from '../../data/aboutData'
import Icon from '../../../components/ui/Icon'

export default function ContactForm() {
  const [search] = useSearchParams()
  const member = team.find((person) => person.key === search.get('member'))
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(
    member
      ? '1-on-1 Fitness Guidance & Coaching'
      : search.get('topic') === 'workouts'
        ? 'Workout Plans & Custom Routines'
        : '',
  )
  const [message, setMessage] = useState(member ? 'Hello ' + member.name + ', ' : '')
  const [error, setError] = useState('')
  const [preview, setPreview] = useState(false)
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (name.trim().length < 2 || message.trim().length < 10) {
      setError('Please enter your name and a message of at least 10 characters.')
      return
    }
    setPreview(true)
  }
  function clearForm() {
    setPreview(false)
    setName('')
    setEmail('')
    setSubject('')
    setMessage('')
  }
  return (
    <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg shadow-xs p-space-lg sm:p-space-xl relative">
      <div className="flex items-center justify-between pb-space-md mb-space-lg">
        <div>
          <h2 className="text-headline-md text-on-surface">Send us a direct message</h2>
          <p className="text-body-sm text-on-surface-variant">
            Fill in your details to preview a message for the support desk.
          </p>
        </div>
        <Icon name="mail" className="text-primary-container text-display-mobile! filled" />
      </div>
      <form
        onSubmit={handleSubmit}
        onChange={() => {
          setPreview(false)
          setError('')
        }}
        className="flex flex-col gap-space-md"
        id="contact-form"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <label className="text-label-lg text-on-surface" htmlFor="contact-name">
              Full Name
            </label>
            <div className="relative">
              <Icon
                name="person"
                className="absolute pointer-events-none left-3.5 top-1/2 -translate-y-1/2 text-outline text-body-lg!"
              />
              <input
                className="w-full bg-surface-container-low focus:bg-surface-container-lowest text-on-surface text-body-md pl-11 pr-4 py-3 rounded-full outline-none transition-all shadow-inner focus:shadow-md"
                id="contact-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Alex Morgan"
                required
                type="text"
              />
            </div>
          </div>
          <div className="flex flex-col gap-space-xs">
            <label className="text-label-lg text-on-surface" htmlFor="contact-email">
              Email Address
            </label>
            <div className="relative">
              <Icon
                name="alternate_email"
                className="absolute pointer-events-none left-3.5 top-1/2 -translate-y-1/2 text-outline text-body-lg!"
              />
              <input
                className="w-full bg-surface-container-low focus:bg-surface-container-lowest text-on-surface text-body-md pl-11 pr-4 py-3 rounded-full outline-none transition-all shadow-inner focus:shadow-md"
                id="contact-email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="alex.morgan@example.com"
                required
                type="email"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-space-xs">
          <label className="text-label-lg text-on-surface" htmlFor="contact-topic">
            Subject Matter
          </label>
          <div className="relative">
            <Icon
              name="category"
              className="absolute pointer-events-none left-3.5 top-1/2 -translate-y-1/2 text-outline text-body-lg!"
            />
            <select
              className="w-full bg-surface-container-low focus:bg-surface-container-lowest text-on-surface text-body-md pl-11 pr-10 py-3 rounded-full outline-none appearance-none transition-all shadow-inner focus:shadow-md cursor-pointer"
              id="contact-topic"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              required
            >
              <option disabled value="">
                Select an area of assistance...
              </option>
              <option value="General Inquiry & Platform Walkthrough">
                General Inquiry &amp; Platform Walkthrough
              </option>
              <option value="Workout Plans & Custom Routines">Workout Plans &amp; Custom Routines</option>
              <option value="Nutrition, Recipes & Dietary Plans">
                Nutrition, Recipes &amp; Dietary Plans
              </option>
              <option value="Technical Support & Subscription Help">
                Technical Support &amp; Subscription Help
              </option>
              <option value="1-on-1 Fitness Guidance & Coaching">
                1-on-1 Fitness Guidance &amp; Coaching
              </option>
            </select>
            <Icon
              name="expand_more"
              className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant"
            />
          </div>
        </div>
        <div className="flex flex-col gap-space-xs">
          <div className="flex justify-between items-center">
            <label className="text-label-lg text-on-surface" htmlFor="contact-message">
              Message
            </label>
            <span className="text-label-md text-outline">
              {message.length ? message.length + ' / 500' : 'Max 500 characters'}
            </span>
          </div>
          <textarea
            className="w-full bg-surface-container-low focus:bg-surface-container-lowest text-on-surface text-body-md p-4 rounded-2xl outline-none transition-all shadow-inner focus:shadow-md resize-none"
            id="contact-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Tell us how we can help you achieve your athletic and wellness goals..."
            required
            rows={5}
            maxLength={500}
          ></textarea>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
          <button
            className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs bg-primary-container hover:bg-primary-fixed-dim text-white text-label-lg px-margin-lg py-3 rounded-full shadow-xs hover:shadow transition-all duration-200"
            type="submit"
          >
            <span>Preview Message</span> <Icon name="visibility" className="text-body-lg! filled" />
          </button>
          <div className="flex items-center gap-space-xs text-on-surface-variant text-body-sm">
            <Icon name="lock" className="text-primary-container text-body-md!" />
            <span>Local preview only. Nothing is sent or saved.</span>
          </div>
        </div>
        {error && (
          <p role="alert" className="text-error">
            {error}
          </p>
        )}
        {preview && (
          <div
            role="status"
            id="form-feedback"
            className="mt-space-sm p-space-md bg-surface-container-low rounded-2xl flex items-start gap-space-sm"
          >
            <Icon name="visibility" className="text-primary-container text-headline-sm!" />
            <div className="min-w-0 break-words">
              <h3 className="text-headline-sm">Message preview</h3>
              <p className="text-body-sm mb-2">Nothing was sent or saved.</p>
              <p>
                {name.trim()} · {email.trim()}
              </p>
              <p className="font-semibold">{subject}</p>
              <p className="whitespace-pre-wrap">{message.trim()}</p>
              <button type="button" onClick={clearForm} className="mt-4 text-primary underline">
                Clear preview and form
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
