import { renderToString } from 'react-dom/server'
import { App } from './App'
import { pages, routes, type Route } from './data/pages'
import { businessConfig } from './data/business'

export { routes }

export function render(route: Route, origin: string, live: boolean) {
  const [, title, description] = pages[route]
  const url = origin + route
  const image = origin + '/images/sunrise.webp'

  const business: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': origin + '/#business',
    name: businessConfig.name,
    description: `${businessConfig.category} in ${businessConfig.address.area}, ${businessConfig.address.city}, ${businessConfig.address.state}.`,
    telephone: businessConfig.phone,
    url: origin + '/',
    hasMap: businessConfig.googleMapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${businessConfig.address.street}, ${businessConfig.address.area}`,
      addressLocality: businessConfig.address.city,
      addressRegion: businessConfig.address.state,
      postalCode: businessConfig.address.postalCode,
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'City',
      name: businessConfig.address.city,
    },
  }

  if (businessConfig.email) {
    business.email = businessConfig.email
  }

  const meta = [
    '<title>' + title.replaceAll('&', '&amp;') + '</title>',
    '<link rel="canonical" href="' + url + '">',
    !live ? '<meta name="robots" content="noindex,nofollow">' : '',
    ...Object.entries({
      description,
      'og:type': 'website',
      'og:title': title,
      'og:description': description,
      'og:url': url,
      'og:image': image,
      'og:image:alt': 'Solar panels catching warm sunlight in an illustrative renewable energy scene',
      'og:site_name': businessConfig.name,
      'og:locale': 'en_IN',
      'twitter:card': 'summary_large_image',
      'twitter:image': image,
      'twitter:title': title,
      'twitter:description': description,
    }).map(
      ([name, value]) =>
        '<meta ' +
        (name.startsWith('og:') ? 'property' : 'name') +
        '="' +
        name +
        '" content="' +
        value.replaceAll('&', '&amp;') +
        '">',
    ),
    '<script type="application/ld+json">' + JSON.stringify(business) + '</script>',
  ]
    .filter(Boolean)
    .join('\n')

  return { meta, body: renderToString(<App route={route} />) }
}
