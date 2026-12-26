import { ArrowRight, ArrowUpRight, Info } from 'lucide-react'
import { businessConfig, enquiry, services } from '../data/business'
import { Heading, Intro, Picture, Rating } from '../components/shared'

export function About() {
  return (
    <>
      <Intro label="About us" title={'About ' + businessConfig.name}>
        A solar energy equipment supplier based in Anuppanadi, Madurai, helping homes and businesses
        explore suitable solar energy solutions.
      </Intro>
      <section className="wrap section split">
        <div className="crop feature">
          <Picture id="installers" eager />
        </div>
        <div>
          <Heading label="Who we are">Practical solar equipment &amp; guidance</Heading>
          <p>
            Sri Supreme Solar Systems serves customers looking for solar panels, inverters,
            batteries, power systems and installation accessories from a local supplier in Madurai.
          </p>
          <p>
            Every home, shop and workspace uses electricity differently. Our customer-focused
            approach helps you compare suitable options based on your daily usage and site space.
          </p>
          <a className="text-link" href="/products/">
            Explore Product Categories
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
      <section className="pale">
        <div className="wrap section split">
          <div>
            <Heading label="Customer support">From enquiry to installation support</Heading>
            <p>
              Reach out by phone or visit our Anuppanadi address with a recent electricity bill to
              discuss equipment options, system planning and potential installation support (subject
              to business confirmation).
            </p>
            <div className="actions">
              <a className="btn navy" href="/services/">
                Explore Services
                <ArrowRight size={18} />
              </a>
              <a className="text-link" href="/contact/">
                Contact Us
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="crop feature">
            <Picture id="home" />
          </div>
        </div>
      </section>
    </>
  )
}

export function Services() {
  return (
    <>
      <Intro label="Our services" title="Solar Supply &amp; Support">
        Explore equipment supply, consultation, installation support, system setup and maintenance
        enquiries available in Madurai. Please confirm specific service scope directly with our team.
      </Intro>
      <div className="wrap">
        {services.map((s, i) => (
          <section key={s.name} id={s.id} className="section split service">
            <div className="crop feature">
              <Picture id={s.photo} eager={i === 0} />
            </div>
            <div>
              <Heading label={s.label}>{s.name}</Heading>
              <p>
                {s.summary} {s.detail}
              </p>
              {s.confirmNote && (
                <p className="confirm-note">
                  <Info size={16} aria-hidden="true" />
                  <span>{s.confirmNote}</span>
                </p>
              )}
              <div className="mt-5">
                <a className="btn navy" href={enquiry(s.name)}>
                  Enquire Now
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

export function Reviews() {
  return (
    <>
      <Intro label="Customer feedback" title="Google Rating &amp; Reviews">
        View the Google Maps rating for {businessConfig.name} and visit the live listing to read or
        share customer reviews.
      </Intro>
      <section className="wrap section split">
        <div>
          <Rating />
          <p>
            Rating reflects the {businessConfig.reviewCount} reviews on the supplied Google Maps
            listing snapshot. Visit the listing directly for the latest reviews and updates.
          </p>
          <a
            className="btn navy"
            href={businessConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Google Maps
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="crop feature">
          <Picture id="cells" eager />
        </div>
      </section>
    </>
  )
}
