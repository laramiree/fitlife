import { useState } from 'react'
import Icon from '../../../components/ui/Icon'

const networks = [
  { name: 'Twitter / X', icon: '', url: 'https://x.com/', count: '84k Follow' },
  { name: 'Instagram', icon: 'photo_camera', url: 'https://www.instagram.com/', count: '192k Active' },
  { name: 'YouTube', icon: 'smart_display', url: 'https://www.youtube.com/', count: '110k Subs' },
  { name: 'LinkedIn', icon: 'work', url: 'https://www.linkedin.com/', count: '25k Pros' },
]
export default function ContactInfo() {
  const [shared, setShared] = useState('')
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setShared('Link copied')
    } catch {
      setShared(window.location.href)
    }
  }
  return (
    <div className="lg:col-span-5 flex flex-col gap-space-lg">
      <div className="bg-surface-container-lowest rounded-lg shadow-xs p-space-lg flex flex-col gap-space-md">
        <h3 className="text-headline-sm text-on-surface flex items-center gap-space-xs">
          <Icon name="corporate_fare" className="text-primary-container filled" /> Direct Headquarters
        </h3>
        <div className="flex items-start gap-space-md bg-surface-container-low p-space-md rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0">
            <Icon name="location_on" className="text-primary text-body-lg!" />
          </div>
          <div className="flex flex-col">
            <span className="text-label-lg text-on-surface">FitLife Global Headquarters</span>
            <span className="text-body-sm text-on-surface-variant">450 Wellness Way, Suite 300</span>
            <span className="text-body-sm text-on-surface-variant">San Francisco, CA 94105, USA</span>
          </div>
        </div>
        <a
          className="relative h-36 rounded-2xl overflow-hidden shadow-inner block"
          target="_blank"
          rel="noreferrer"
          href="https://www.google.com/maps/search/?api=1&query=450+Wellness+Way+San+Francisco+CA+94105"
        >
          <div className="absolute inset-0 bg-surface-container-high flex flex-col items-center justify-center text-center p-space-md">
            <Icon name="map" className="text-primary-container text-display-mobile! mb-1" />
            <span className="text-label-md text-on-surface">San Francisco Campus</span>
            <span className="text-body-sm text-on-surface-variant">
              Open for scheduled training evaluations
            </span>
          </div>
        </a>
      </div>
      <div className="bg-surface-container-lowest rounded-lg shadow-xs p-space-lg flex flex-col gap-space-md">
        <h3 className="text-headline-sm text-on-surface flex items-center gap-space-xs">
          <Icon name="support_agent" className="text-primary-container filled" /> Direct Inboxes &amp;
          Schedule
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          <div className="bg-surface-container-low p-space-md rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-primary-container text-label-md">
              <Icon name="mail" className="text-sm!" /> <span>General &amp; Member Support</span>
            </div>
            <a
              className="text-body-sm text-on-surface hover:text-primary-container font-semibold truncate transition-colors"
              href="mailto:support@fitlife-wellness.demo"
            >
              support@fitlife-wellness.demo
            </a>
          </div>
          <div className="bg-surface-container-low p-space-md rounded-2xl flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-tertiary text-label-md">
              <Icon name="handshake" className="text-sm!" /> <span>Partnerships &amp; Press</span>
            </div>
            <a
              className="text-body-sm text-on-surface hover:text-tertiary font-semibold truncate transition-colors"
              href="mailto:partnerships@fitlife-wellness.demo"
            >
              partnerships@fitlife-wellness.demo
            </a>
          </div>
        </div>
        <div className="bg-surface-container-low p-space-md rounded-2xl flex flex-col gap-space-xs">
          <div className="flex items-center gap-space-xs text-on-surface text-label-lg">
            <Icon name="schedule" className="text-primary-container text-body-lg!" />
            <span>Operating Hours</span>
          </div>
          <p className="text-body-sm text-on-surface-variant flex gap-2 justify-between">
            <span>Monday – Friday:</span>{' '}
            <span className="font-semibold text-on-surface">8:00 AM – 6:00 PM PST</span>
          </p>
          <p className="text-body-sm text-on-surface-variant flex gap-2 justify-between">
            <span>Weekend Coaching Support:</span>{' '}
            <span className="font-semibold text-on-surface">9:00 AM – 2:00 PM PST</span>
          </p>
        </div>
      </div>
      <div className="bg-surface-container-lowest rounded-lg shadow-xs p-space-lg flex flex-col gap-space-md">
        <div className="relative flex items-center justify-between">
          <div>
            <h4 className="text-headline-sm text-on-surface">Digital Communities</h4>
            <p className="text-body-sm text-on-surface-variant">Engage with 350K+ athletes daily</p>
          </div>
          <button type="button" aria-label="Share contact page" onClick={share} onBlur={() => setShared('')}>
            <Icon name="share" className="text-on-surface-variant" />
          </button>
          {shared && (
            <p
              role="status"
              className="absolute right-0 top-full bg-white shadow-md p-2 text-primary text-body-sm break-all"
            >
              {shared}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 max-[365px]:grid-cols-1 gap-space-sm">
          {networks.map((network) => (
            <a
              key={network.name}
              className="p-space-md bg-surface-container-low hover:bg-surface-container-high rounded-2xl flex items-center gap-space-sm transition-all group"
              target="_blank"
              rel="noreferrer"
              href={network.url}
            >
              <div className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface group-hover:text-primary-container shadow-xs">
                {network.icon ? (
                  <Icon name={network.icon} className="text-body-lg!" />
                ) : (
                  <span className="font-bold text-sm">𝕏</span>
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-label-md text-on-surface">{network.name}</span>
                <span className="text-body-sm text-on-surface-variant">{network.count}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
