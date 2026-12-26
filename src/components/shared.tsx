import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Clock3, Mail, MapPin, Menu, Phone, Star, X } from 'lucide-react'
import {
  businessConfig,
  directionsUrl,
  formattedAddress,
  heroPhotos,
  photos,
  type Photo,
} from '../data/business'
import { pages, routes, type Route } from '../data/pages'

export function Picture({
  id,
  hero = false,
  eager = false,
}: {
  id: Photo
  hero?: boolean
  eager?: boolean
}) {
  const width = heroPhotos.includes(id) ? 2160 : 1440
  return (
    <img
      src={'/images/' + id + '.webp'}
      srcSet={'/images/' + id + '-small.webp 800w, /images/' + id + '.webp ' + width + 'w'}
      sizes={hero ? '100vw' : '(max-width: 800px) 100vw, 46vw'}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      alt={photos[id] + ' (illustrative photo)'}
    />
  )
}

function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 44 44"
      width="42"
      height="42"
      fill="none"
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="11" fill={dark ? '#1B3A57' : '#102A43'} />
      <path d="M11 25c0-6.075 4.925-11 11-11s11 4.925 11 11" fill="#F59E0B" />
      <path
        d="M22 6.5v3.5M10.9 11.9l2.5 2.5M33.1 11.9l-2.5 2.5"
        stroke="#F59E0B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M7.5 26.8h29l-2.9 8.7H10.4l-2.9-8.7Z"
        fill={dark ? '#0B1E30' : '#1B4B72'}
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 31.2h25.2M17 26.8l-1.3 8.7M27 26.8l1.3 8.7"
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeOpacity="0.88"
      />
    </svg>
  )
}

function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <a href="/" className="brand" aria-label={businessConfig.name}>
      <BrandMark dark={dark} />
      <span>
        {businessConfig.shortName} <small>{businessConfig.subName}</small>
      </span>
    </a>
  )
}

export function Header({ route }: { route: string }) {
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const close = () => setOpen(false)
    const resize = matchMedia('(min-width: 1024px)')
    resize.addEventListener('change', close)
    return () => resize.removeEventListener('change', close)
  }, [])
  return (
    <header
      className="sticky top-0 z-30 bg-white"
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false)
          menu.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <a className="skip" href="#content">
        Skip to main content
      </a>
      <div className="wrap bar flex items-center justify-between">
        <Brand />
        <a className="btn navy header-call" href={'tel:' + businessConfig.phone}>
          <Phone size={17} strokeWidth={2.3} />
          Call Now
        </a>
        <button
          className="menu-button lg:hidden"
          ref={menu}
          aria-controls="nav"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>
          {routes.map((path) => (
            <a
              key={path}
              href={path}
              aria-current={route === path ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {pages[path][0]}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export function Heading({
  label,
  children,
  href,
  link,
}: {
  label: string
  children: ReactNode
  href?: Route
  link?: string
}) {
  return (
    <div className="heading">
      <div>
        <div className="eyebrow">{label}</div>
        <h2>{children}</h2>
      </div>
      {href && (
        <a className="text-link" href={href}>
          {link}
          <ArrowRight size={19} />
        </a>
      )}
    </div>
  )
}

export function Intro({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children: ReactNode
}) {
  return (
    <div className="intro">
      <div className="wrap">
        <div className="eyebrow">{label}</div>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </div>
  )
}

export function Rating() {
  return (
    <div className="rating">
      <strong>{businessConfig.rating.toFixed(1)}</strong>
      <span>
        <span className="flex gap-1" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} size={19} fill="currentColor" strokeWidth={0} />
          ))}
        </span>
        <span>
          out of 5 · {businessConfig.reviewCount} Google reviews
        </span>
      </span>
    </div>
  )
}

export function CTA() {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <div className="eyebrow">Request information</div>
          <h2>Looking for solar solutions in Madurai?</h2>
        </div>
        <div className="cta-actions">
          <a className="btn amber" href="/contact/">
            Get a Quote
            <ArrowUpRight size={19} />
          </a>
          <a className="btn glass" href={'tel:' + businessConfig.phone}>
            <Phone size={17} />
            Call {businessConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand dark />
            <p>{businessConfig.category}</p>
            <p>
              Solar energy products and customer-focused solar solutions in{' '}
              {businessConfig.address.area}, {businessConfig.address.city}.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            {routes.slice(1).map((path) => (
              <a key={path} href={path}>
                {pages[path][0]}
              </a>
            ))}
          </div>
          <div>
            <h3>Reach us</h3>
            <a href={'tel:' + businessConfig.phone}>
              <Phone />
              {businessConfig.phoneDisplay}
            </a>
            {businessConfig.email && (
              <a href={'mailto:' + businessConfig.email}>
                <Mail />
                {businessConfig.email}
              </a>
            )}
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin />
              {formattedAddress}
            </a>
          </div>
          <div>
            <h3>Operating hours</h3>
            <p className="flex gap-2">
              <Clock3 className="shrink-0 mt-0.5" size={17} />
              <span>{businessConfig.hours.summary}</span>
            </p>
            <p>{businessConfig.hours.detail}</p>
          </div>
        </div>
        <div className="fine">
          <span>
            © {new Date().getFullYear()} {businessConfig.name}
          </span>
          <span>All photography is illustrative; not actual customer projects.</span>
        </div>
      </div>
    </footer>
  )
}

export function Modal({
  children,
  label,
  close,
  step,
}: {
  children: ReactNode
  label: string
  close: () => void
  step?: (delta: number) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={step ? 'viewer' : 'modal'}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step?.(1)
        if (e.key === 'ArrowLeft') step?.(-1)
      }}
    >
      <div>
        <button className="close" aria-label="Close" onClick={close}>
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
