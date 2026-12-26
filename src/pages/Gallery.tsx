import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from 'lucide-react'
import { Heading, Intro, Modal, Picture } from '../components/shared'
import { businessConfig, photos, type Photo } from '../data/business'

const gallery: { id: Photo; group: string }[] = [
  { id: 'home', group: 'Rooftops' },
  { id: 'inverters', group: 'Equipment' },
  { id: 'detail', group: 'Installation' },
  { id: 'batteries', group: 'Equipment' },
  { id: 'industry', group: 'Rooftops' },
  { id: 'mounting', group: 'Installation' },
  { id: 'accessories', group: 'Equipment' },
  { id: 'business', group: 'Rooftops' },
  { id: 'installers', group: 'Installation' },
  { id: 'panels', group: 'Equipment' },
  { id: 'cells', group: 'Equipment' },
  { id: 'array', group: 'Rooftops' },
]

export function Gallery({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState('All')
  const [index, setIndex] = useState<number | null>(null)
  const items = preview
    ? gallery.slice(0, 3)
    : gallery.filter((g) => filter === 'All' || filter === g.group)
  const step = (d: number) => setIndex((i) => ((i ?? 0) + items.length + d) % items.length)
  return (
    <>
      {!preview && (
        <Intro label="Gallery" title="Solar in Focus">
          Browse illustrative stock photos of rooftop installations, solar panels, inverters,
          batteries and accessories. These images are not completed customer projects.
          <br />
          <a
            className="text-link mt-2"
            href={businessConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Business Listing on Google Maps <ArrowUpRight size={18} />
          </a>
        </Intro>
      )}
      <section className="wrap section">
        {preview ? (
          <Heading label="Photo gallery" href="/gallery/" link="View Gallery">
            Solar in Focus
          </Heading>
        ) : (
          <div className="chips mb-8">
            {['All', 'Rooftops', 'Equipment', 'Installation'].map((group) => (
              <button key={group} aria-pressed={filter === group} onClick={() => setFilter(group)}>
                {group}
              </button>
            ))}
          </div>
        )}
        <div className="gallery grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {items.map(({ id }, i) => (
            <button
              key={id}
              className="crop"
              onClick={() => setIndex(i)}
              aria-label={'Enlarge photo of ' + photos[id].toLowerCase()}
            >
              <Picture id={id} />
              <Expand size={21} />
            </button>
          ))}
        </div>
        <p className="caption">
          Illustrative stock photography only — genuine project photos can be added once supplied by
          the business owner.
        </p>
        {index !== null && (
          <Modal label="Solar photo viewer" close={() => setIndex(null)} step={step}>
            <Picture key={items[index].id} id={items[index].id} eager hero />
            <div className="viewbar">
              <button aria-label="Previous photo" onClick={() => step(-1)}>
                <ArrowLeft />
              </button>
              <span aria-live="polite">
                {index + 1} / {items.length} · {photos[items[index].id]} (illustrative)
              </span>
              <button aria-label="Next photo" onClick={() => step(1)}>
                <ArrowRight />
              </button>
            </div>
          </Modal>
        )}
      </section>
    </>
  )
}
