import { useState } from 'react'
import { LazyMotion, domAnimation, useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
} from 'lucide-react'
import { Heading, Picture, Rating } from '../components/shared'
import {
  businessConfig,
  directionsUrl,
  formattedAddress,
  mapEmbedUrl,
  services,
} from '../data/business'
import { Preview } from './Catalogue'
import { Gallery } from './Gallery'

const slides = [
  {
    image: 'sunrise',
    first: 'Power Your Future with',
    accent: 'Smarter Solar Energy',
    copy: 'Explore reliable solar energy products and professional solar solutions for your home and business.',
  },
  {
    image: 'fitting',
    first: 'Solar Equipment &',
    accent: 'Installation Support',
    copy: 'Source panels, inverters, batteries, power systems and accessories with customer-focused guidance in Madurai.',
  },
  {
    image: 'array',
    first: 'Clean Energy Options for',
    accent: 'Homes & Businesses',
    copy: 'Talk through your electricity needs and roof layout with Sri Supreme Solar Systems in Anuppanadi.',
  },
] as const

const reasons = [
  {
    title: 'Solar equipment under one roof',
    text: 'Enquire about panels, inverters, batteries, complete systems and core accessories from a single local supplier.',
  },
  {
    title: 'Practical, need-first guidance',
    text: 'Share your power bill and roof space to discuss suitable options without pressure or confusing jargon.',
  },
  {
    title: 'Direct Madurai contact',
    text: 'Speak directly with Sri Supreme Solar Systems in Anuppanadi for availability, quotes and support confirmation.',
  },
] as const

function Hero() {
  const [active, setActive] = useState(0)
  const slide = slides[active]
  const step = (d: number) => setActive((i) => (i + d + slides.length) % slides.length)
  const reduce = useReducedMotion()
  return (
    <section className="hero" aria-label="Solar solutions" aria-roledescription="carousel">
      <LazyMotion features={domAnimation}>
        <m.div
          className={'backdrop scene' + active}
          key={active}
          initial={false}
          animate={{ opacity: 1 }}
        >
          <Picture id={slide.image} hero eager />
        </m.div>
        <div className="wrap">
          <div className="hero-copy">
            <div className="place">
              <MapPin size={17} strokeWidth={2.4} />
              Anuppanadi, Madurai · Tamil Nadu
            </div>
            <m.div
              aria-live="polite"
              key={slide.first}
              initial={reduce ? false : { y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.38 }}
            >
              <h1>
                {slide.first}{' '}
                <br />
                <span>{slide.accent}</span>
              </h1>
              <p>{slide.copy}</p>
            </m.div>
            <div className="actions">
              <a className="btn amber" href="/contact/">
                Get a Quote
                <ArrowUpRight size={20} />
              </a>
              <a className="btn glass" href="/products/">
                Explore Our Solutions
                <ArrowRight size={19} />
              </a>
            </div>
          </div>
          <div className="slider-bar">
            <div className="progress" aria-label={'Slide ' + (active + 1) + ' of ' + slides.length}>
              0{active + 1}
              <span>
                <i style={{ transform: 'translateX(' + active * 100 + '%)' }} />
              </span>
              0{slides.length}
            </div>
            <div className="flex gap-3">
              <button onClick={() => step(-1)} aria-label="Previous slide">
                <ArrowLeft size={21} />
              </button>
              <button onClick={() => step(1)} aria-label="Next slide">
                <ArrowRight size={21} />
              </button>
            </div>
          </div>
        </div>
      </LazyMotion>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <Preview />
      <section className="pale">
        <div className="wrap section split">
          <div className="crop feature">
            <Picture id="fitting" />
          </div>
          <div>
            <Heading label="About us">{businessConfig.name}</Heading>
            <p>
              Based in Anuppanadi, Madurai, Sri Supreme Solar Systems is a solar energy equipment
              supplier helping homes and businesses explore solar products, system planning and
              installation support.
            </p>
            <div className="rows">
              {services.slice(0, 3).map((s) => (
                <a key={s.name} href={'/services/#' + s.id}>
                  {s.name}
                  <ArrowUpRight size={19} />
                </a>
              ))}
            </div>
            <a className="text-link" href="/about/">
              More About Us
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap trust split">
        <div>
          <Heading label="Why choose us">Clear guidance for smarter solar</Heading>
          <ul className="trust-list">
            {reasons.map((item) => (
              <li key={item.title}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="trust-rating-card">
          <Rating />
          <p className="mt-2">
            Based on the provided Google Maps listing snapshot. Visit our listing for the latest
            customer reviews.
          </p>
          <a className="text-link mt-4" href="/reviews/">
            View Google Listing <ArrowRight size={18} />
          </a>
        </div>
      </section>
      <Gallery preview />
      <section className="pale">
        <div className="wrap section split location-preview">
          <div>
            <Heading label="Visit & enquire">Find us in Anuppanadi, Madurai</Heading>
            <div className="contacts home-contacts">
              <a href={'tel:' + businessConfig.phone}>
                <Phone />
                <span>
                  <strong>Phone</strong>
                  {businessConfig.phoneDisplay}
                </span>
              </a>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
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
                  {businessConfig.hours.detail}
                </span>
              </div>
            </div>
            <div className="actions home-contact-actions">
              <a className="btn navy" href="/contact/">
                Send an Enquiry
                <ArrowRight size={18} />
              </a>
              <a
                className="text-link"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="map-frame">
            <iframe
              title={'Google Maps location of ' + businessConfig.name}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  )
}
