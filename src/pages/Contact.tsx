import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import {
  businessConfig,
  directionsUrl,
  formattedAddress,
  mapEmbedUrl,
  products,
  services,
  whatsappUrl,
} from '../data/business'
import { Intro, Modal } from '../components/shared'

const interests: string[] = [...products, ...services].map((item) => item.name)
interests.push('General enquiry')

function EnquiryForm() {
  const [interest, setInterest] = useState('')
  const [draft, setDraft] = useState('')
  const [status, setStatus] = useState('')
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('interest')
    if (value && interests.includes(value)) setInterest(value)
  }, [])
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const field = (name: string) => String(data.get(name) ?? '').trim()
    const phone = field('phone')
    const email = field('email')
    const errors: Record<string, string> = {
      name: /\p{L}/u.test(field('name')) ? '' : 'Enter your name.',
      phone: /^(?:\+91|91|0)?[6-9]\d{9}$/.test(phone.replace(/[\s()-]/g, ''))
        ? ''
        : 'Enter a 10-digit Indian mobile number, optionally with +91.',
      email: !email || /^.+@.+\..+$/.test(email) ? '' : 'Enter a valid email address.',
      message: field('message').length < 5 ? 'Please add a little more detail.' : '',
    }
    for (const [key, message] of Object.entries(errors)) {
      const input = form.elements.namedItem(key) as HTMLInputElement
      input.setCustomValidity(message)
    }
    if (!form.reportValidity()) return
    setStatus('')
    const lines = [
      'Hello ' + businessConfig.name + ',',
      '',
      'I am interested in ' + interest + '.',
      field('message'),
      '',
      'Name: ' + field('name'),
      'Phone: ' + phone,
    ]
    if (email) lines.push('Email: ' + email)
    setDraft(lines.join('\n'))
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft)
      setStatus('Enquiry copied to your clipboard.')
    } catch {
      setStatus('Select and copy the enquiry text above.')
    }
  }
  return (
    <div className="form-card">
      <h2>Request a quote or enquiry</h2>
      <p>
        Fill in your requirements below to prepare a structured enquiry summary. Call{' '}
        <strong>{businessConfig.phoneDisplay}</strong> directly to speak with our team.
      </p>
      <form onSubmit={prepare} onInput={(e) => (e.target as HTMLInputElement).setCustomValidity('')}>
        <label>
          Name *
          <input name="name" required autoComplete="name" maxLength={80} />
        </label>
        <label>
          Phone number *
          <input
            name="phone"
            required
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            maxLength={20}
          />
        </label>
        <label className="wide">
          Email (optional)
          <input type="email" name="email" autoComplete="email" maxLength={128} />
        </label>
        <label className="wide">
          Product or service *
          <select
            name="interest"
            value={interest}
            required
            onChange={(e) => setInterest(e.target.value)}
          >
            <option value="">Select your interest</option>
            {interests.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className="wide">
          Message *
          <textarea name="message" rows={4} maxLength={600} required />
        </label>
        <button type="submit" className="btn navy wide">
          Prepare Enquiry
          <ArrowRight size={18} />
        </button>
      </form>
      {draft && (
        <Modal label="Enquiry summary" close={() => setDraft('')}>
          <div className="details">
            <h2>Review your enquiry</h2>
            <p>
              Nothing has been sent yet. Copy this summary to share it with{' '}
              <strong>{businessConfig.name}</strong> or call{' '}
              <strong>{businessConfig.phoneDisplay}</strong> directly.
              {!businessConfig.email && !businessConfig.whatsapp.enabled && (
                <> Official email and WhatsApp delivery are pending owner confirmation.</>
              )}
            </p>
            <textarea
              aria-label="Enquiry text"
              value={draft}
              readOnly
              rows={8}
              onFocus={(e) => e.currentTarget.select()}
            />
            <div className="actions">
              <a className="btn amber" href={'tel:' + businessConfig.phone}>
                <Phone size={17} /> Call Now
              </a>
              {businessConfig.whatsapp.enabled && (
                <a
                  className="btn navy"
                  href={whatsappUrl(draft)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={17} /> Send on WhatsApp
                </a>
              )}
              {businessConfig.email && (
                <a
                  className="btn navy"
                  href={
                    'mailto:' +
                    businessConfig.email +
                    '?subject=' +
                    encodeURIComponent('Enquiry about ' + interest) +
                    '&body=' +
                    encodeURIComponent(draft)
                  }
                >
                  <Mail size={17} /> Open Email App
                </a>
              )}
              <button type="button" className="text-link" onClick={copy}>
                Copy Enquiry <Copy size={16} />
              </button>
            </div>
            <div role="status">{status}</div>
          </div>
        </Modal>
      )}
    </div>
  )
}

export function Contact() {
  return (
    <>
      <Intro label="Contact us" title={'Contact ' + businessConfig.name}>
        Call our Madurai number, prepare a solar enquiry or get directions to our Anuppanadi
        location.
      </Intro>
      <div className="wrap section contact-grid">
        <section>
          <h2>Get in touch</h2>
          <div className="contacts">
            <a href={'tel:' + businessConfig.phone}>
              <Phone />
              <span>
                <strong>Phone (Click to call)</strong>
                <span className="block">{businessConfig.phoneDisplay}</span>
              </span>
            </a>
            {businessConfig.whatsapp.enabled ? (
              <a
                href={whatsappUrl(
                  'Hello ' +
                    businessConfig.name +
                    ', I would like to enquire about solar products and solutions.',
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle />
                <span>
                  <strong>WhatsApp Enquiry</strong>
                  Message {businessConfig.phoneDisplay} on WhatsApp
                </span>
              </a>
            ) : (
              <div>
                <MessageCircle />
                <span>
                  <strong>WhatsApp Enquiry</strong>
                  Pending confirmation that {businessConfig.phoneDisplay} is WhatsApp-enabled. Please
                  call directly in the meantime.
                </span>
              </div>
            )}
            {businessConfig.email && (
              <a href={'mailto:' + businessConfig.email}>
                <Mail />
                <span>
                  <strong>Email</strong>
                  {businessConfig.email}
                </span>
              </a>
            )}
            <a target="_blank" rel="noopener noreferrer" href={businessConfig.googleMapsUrl}>
              <MapPin />
              <span>
                <strong>Address</strong>
                {formattedAddress}
              </span>
            </a>
            <div>
              <Clock3 />
              <span>
                <strong>Operating hours</strong>
                <span className="block">{businessConfig.hours.summary}</span>
                <span className="block mt-0.5">{businessConfig.hours.detail}</span>
              </span>
            </div>
          </div>
          <iframe
            title={'Google Maps location of ' + businessConfig.name}
            src={mapEmbedUrl}
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div className="actions contact-map-links">
            <a className="btn navy" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              Get Directions
              <ArrowUpRight size={18} />
            </a>
            <a
              className="text-link"
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Maps Listing
              <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
        <EnquiryForm />
      </div>
    </>
  )
}
