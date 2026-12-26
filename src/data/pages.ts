export const pages = {
  '/': [
    'Home',
    'Sri Supreme Solar Systems | Solar Energy Equipment Supplier in Madurai',
    'Explore solar panels, inverters, batteries, power systems and installation support with Sri Supreme Solar Systems in Anuppanadi, Madurai.',
  ],
  '/about/': [
    'About Us',
    'About Sri Supreme Solar Systems | Solar Company in Madurai',
    'Learn about Sri Supreme Solar Systems, a solar energy equipment supplier based in Anuppanadi, Madurai, serving homes and businesses.',
  ],
  '/products/': [
    'Products',
    'Solar Panels, Inverters & Batteries in Madurai | Sri Supreme Solar Systems',
    'Browse solar panels, inverters, batteries, power systems and accessories from Sri Supreme Solar Systems in Anuppanadi, Madurai.',
  ],
  '/services/': [
    'Services',
    'Solar Equipment Supply & Support | Sri Supreme Solar Systems',
    'Explore solar equipment supply, system consultation, installation support, setup and technical support enquiries in Madurai.',
  ],
  '/gallery/': [
    'Gallery',
    'Solar Gallery | Sri Supreme Solar Systems, Madurai',
    'View illustrative photos of rooftop solar systems, panels, inverters, batteries, accessories and solar installation work.',
  ],
  '/reviews/': [
    'Reviews',
    'Google Rating & Reviews | Sri Supreme Solar Systems',
    'View the 4.8/5 Google rating across 4 reviews for Sri Supreme Solar Systems in Anuppanadi, Madurai and open the Google Maps listing.',
  ],
  '/contact/': [
    'Contact',
    'Contact Sri Supreme Solar Systems | Anuppanadi, Madurai',
    'Call +91 99428 71292, submit a solar enquiry or get directions to Sri Supreme Solar Systems, 7/9 Chatti Ramaswamy Pillai Lane, Anuppanadi, Madurai.',
  ],
} as const

export type Route = keyof typeof pages
export const routes = Object.keys(pages) as Route[]
