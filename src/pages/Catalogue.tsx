import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react'
import { enquiry, products, type Product } from '../data/business'
import { Heading, Intro, Modal, Picture } from '../components/shared'

export function Cards({ items }: { items: readonly Product[] }) {
  const [selected, select] = useState<Product>()
  return (
    <>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((product) => (
          <article className="product" key={product.name}>
            <div className="crop">
              <Picture id={product.photo} />
            </div>
            <div className="details">
              <div className="tag">{product.group}</div>
              <h3>{product.name}</h3>
              <p>{product.summary}</p>
              <button
                className="text-link"
                onClick={() => select(product)}
                aria-label={'Explore ' + product.name}
              >
                Explore <ArrowUpRight size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <Modal label={selected.name} close={() => select(undefined)}>
          <Picture id={selected.photo} eager />
          <div className="details">
            <div className="eyebrow">{selected.group}</div>
            <h2>{selected.name}</h2>
            <p>
              {selected.summary} {selected.detail}
            </p>
            <a href={enquiry(selected.name)} className="btn navy">
              Enquire Now
              <ArrowRight size={18} />
            </a>
          </div>
        </Modal>
      )}
    </>
  )
}

export function Preview() {
  return (
    <section className="wrap section">
      <Heading label="Our products" href="/products/" link="View All 5 Categories">
        Solar Products &amp; Solutions
      </Heading>
      <Cards items={products.slice(0, 3)} />
    </section>
  )
}

export function Catalogue() {
  const [filter, setFilter] = useState('All')
  const [query, search] = useState('')
  const items = products.filter(
    (p) =>
      (filter === 'All' || p.group === filter) &&
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((term) => [p.name, p.group, p.summary, p.detail].join(' ').toLowerCase().includes(term)),
  )
  return (
    <>
      <Intro label="Product categories" title="Solar Products">
        Browse solar panels, inverters, batteries, power systems and accessories. Contact Sri
        Supreme Solar Systems to confirm current models, specifications and availability.
      </Intro>
      <section className="wrap section">
        <div className="filters">
          <div className="chips">
            {['All', ...products.map((p) => p.group)].map((label) => (
              <button aria-pressed={filter === label} key={label} onClick={() => setFilter(label)}>
                {label}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={19} />
            <input
              type="text"
              aria-label="Search products"
              placeholder="Search products"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => search('')}>
                <X size={18} />
              </button>
            )}
          </label>
        </div>
        <span className="sr-only" role="status">
          {items.length} products found
        </span>
        {items.length ? (
          <Cards items={items} />
        ) : (
          <div className="empty">
            <h2>No matching products</h2>
            <button
              className="text-link"
              onClick={() => {
                search('')
                setFilter('All')
              }}
            >
              Clear search and filters <ArrowRight size={17} />
            </button>
          </div>
        )}
        <p className="caption">
          Images illustrate product categories and are not specific stocked brands or models. Call us
          for availability and pricing enquiries.
        </p>
      </section>
    </>
  )
}
