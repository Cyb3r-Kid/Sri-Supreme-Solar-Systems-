export const businessConfig = {
  name: 'Sri Supreme Solar Systems',
  shortName: 'Sri Supreme',
  subName: 'Solar Systems',
  category: 'Solar Energy Equipment Supplier',
  phone: '+919942871292',
  phoneDisplay: '+91 99428 71292',
  /** Add verified official enquiry email when confirmed by the business owner. */
  email: '',
  /** Set enabled to true only after confirming +91 99428 71292 is WhatsApp-enabled. */
  whatsapp: {
    enabled: false,
    number: '919942871292',
  },
  address: {
    street: '7/9, Chatti Ramaswamy Pillai Lane',
    area: 'Anuppanadi',
    city: 'Madurai',
    state: 'Tamil Nadu',
    postalCode: '625009',
    country: 'India',
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/sri+supreme+solar+systems/@9.9041684,77.0223425,9z/data',
  rating: 4.8,
  reviewCount: 4,
  ratingSnapshot: 'Provided listing snapshot',
  hours: {
    confirmed: false,
    summary: 'Call to confirm hours',
    detail: 'Listing indicates 24 hours; please call before visiting to confirm current operating hours.',
  },
} as const

export const formattedAddress = [
  businessConfig.address.street,
  businessConfig.address.area,
  `${businessConfig.address.city}, ${businessConfig.address.state} – ${businessConfig.address.postalCode}`,
].join(', ')

const mapQuery = [
  businessConfig.name,
  businessConfig.address.street,
  businessConfig.address.area,
  businessConfig.address.city,
  businessConfig.address.state,
  businessConfig.address.postalCode,
  businessConfig.address.country,
].join(', ')

export const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(mapQuery)

export const mapEmbedUrl =
  'https://www.google.com/maps?q=' + encodeURIComponent(mapQuery) + '&z=16&output=embed'

export const whatsappUrl = (message: string) =>
  'https://wa.me/' +
  businessConfig.whatsapp.number +
  '?text=' +
  encodeURIComponent(message)

export const photos = {
  sunrise: 'Sunlight reflecting off solar panels below mountains and wind turbines',
  home: 'Solar panels installed on a residential tiled roof',
  panels: 'Close-up sunlight across photovoltaic solar panel cells',
  inverters: 'Unbranded wall-mounted solar inverter with distribution boxes',
  batteries: 'Solar battery storage bank connected to protection switchgear',
  accessories: 'Solar mounting rail, DC cable, connectors and roof hardware',
  industry: 'Commercial industrial rooftop covered with rows of solar panels',
  business: 'Rooftop commercial solar panels overlooking a city at sunset',
  fitting: 'A technician positioning a solar panel on a sloped rooftop',
  installers: 'Technicians working across a large commercial solar array',
  detail: 'A technician preparing solar cables and connectors beside roof panels',
  mounting: 'Installers aligning solar panels on a flat rooftop mounting structure',
  cells: 'Evening light reflecting across rows of photovoltaic cells',
  array: 'Rows of blue solar panels aligned beneath a clear sky',
}

export type Photo = keyof typeof photos

export const heroPhotos: readonly Photo[] = ['sunrise', 'fitting', 'array']

export const products = [
  {
    name: 'Solar Panels',
    group: 'Panels',
    photo: 'panels',
    summary:
      'Photovoltaic modules to capture sunlight for residential and commercial energy systems.',
    detail:
      'Available panel options depend on your roof dimensions, shade conditions and energy goals. Contact Sri Supreme Solar Systems to confirm current availability and suitable choices.',
  },
  {
    name: 'Solar Inverters',
    group: 'Inverters',
    photo: 'inverters',
    summary:
      'Power conversion equipment that connects solar generation to everyday electrical loads.',
    detail:
      'Selecting an inverter depends on your system setup, connected appliances and backup preferences. Speak with our team to explore options matched to your property.',
  },
  {
    name: 'Solar Batteries',
    group: 'Batteries',
    photo: 'batteries',
    summary:
      'Energy storage solutions to help store daytime solar power for use when needed.',
    detail:
      'Battery requirements vary based on evening usage and backup expectations. Call us to check current storage options and discuss what suits your home or business.',
  },
  {
    name: 'Solar Power Systems',
    group: 'Systems',
    photo: 'home',
    summary:
      'Complete rooftop solar solutions tailored for homes, shops and commercial buildings.',
    detail:
      'Share your electricity bill and basic roof details so we can help you explore a balanced solar setup for your daytime or backup power needs.',
  },
  {
    name: 'Solar Accessories',
    group: 'Accessories',
    photo: 'accessories',
    summary:
      'Essential balance-of-system components including mounting hardware, cables and connectors.',
    detail:
      'Proper mounting, wiring and protection parts help tie a solar setup together safely. Enquire directly to confirm compatible components and availability.',
  },
] as const

export type Product = (typeof products)[number]

export const services = [
  {
    id: 'equipment-supply',
    label: 'Supply',
    name: 'Solar Equipment Supply',
    photo: 'panels',
    summary:
      'Source solar panels, inverters, batteries, power systems and core accessories in Anuppanadi, Madurai.',
    detail:
      'Call ahead or visit our Madurai location to check current product categories, lead times and availability for your residential or commercial requirements.',
    confirmNote: '',
  },
  {
    id: 'system-consultation',
    label: 'Consultation',
    name: 'Solar System Consultation',
    photo: 'mounting',
    summary:
      'Talk through your electricity consumption, roof space and solar goals before selecting equipment.',
    detail:
      'Bringing a recent electricity bill and a few roof photos helps frame practical questions about panel placement, backup preferences and suitable system configurations.',
    confirmNote: 'Service scope confirmed upon enquiry.',
  },
  {
    id: 'installation-support',
    label: 'Installation',
    name: 'Solar Installation Support',
    photo: 'fitting',
    summary:
      'Guidance and support to move from equipment selection toward a properly placed solar setup.',
    detail:
      'Discuss roof type, access conditions and scheduling with our team so we can confirm how installation support applies to your property in or around Madurai.',
    confirmNote: 'Subject to business-owner confirmation.',
  },
  {
    id: 'system-setup',
    label: 'Setup',
    name: 'Solar System Setup',
    photo: 'installers',
    summary:
      'Coordinated planning for panels, inverters, batteries and balance-of-system components.',
    detail:
      'Whether outfitting a residence or a commercial building, share your site details so we can clarify setup requirements and next steps.',
    confirmNote: 'Subject to business-owner confirmation.',
  },
  {
    id: 'technical-support',
    label: 'Support',
    name: 'Technical Support and Maintenance',
    photo: 'detail',
    summary:
      'Ongoing assistance enquiries for solar equipment checks, troubleshooting and upkeep.',
    detail:
      'Reach out by phone to confirm current support availability, inspection scheduling and maintenance options for existing or planned solar systems.',
    confirmNote: 'Subject to business-owner confirmation.',
  },
] as const

export const enquiry = (name: string) => '/contact/?interest=' + encodeURIComponent(name)
