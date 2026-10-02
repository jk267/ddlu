import { asset } from '../lib/asset'

export type GalleryImage = {
  src: string
  alt: string
  /** `full` spans the whole row, `half` sits next to another half. */
  size: 'full' | 'half'
  caption?: string
  /** Show the whole image on a white card instead of cropping it (for maps and diagrams). */
  contain?: boolean
  /** CSS aspect-ratio for the frame, e.g. `1864 / 1214`. Defaults by `size`. */
  aspect?: string
}

export type Reflection = {
  title: string
  paragraphs: string[]
  nextTitle: string
  next: string[]
}

export type Project = {
  slug: string
  name: string
  tags: string[]
  role: string
  client: string
  type: string
  overview: string
  /** Optional one-line thesis shown under the overview. */
  coreIdea?: string
  /** Optional note on the nature of the work, e.g. academic study. */
  note?: string
  reflection?: Reflection
  cover: string
  hero: string
  gallery: GalleryImage[]
}

const layout: GalleryImage['size'][] = ['full', 'half', 'half', 'full', 'half', 'half', 'full']

// Placeholder images live in public/images/projects/<slug>/. Drop real images in
// and update the paths below (any format works: .jpg, .webp, .avif, .svg).
function images(slug: string, name: string) {
  const base = `images/projects/${slug}`
  return {
    cover: asset(`${base}/cover.svg`),
    hero: asset(`${base}/hero.svg`),
    gallery: layout.map((size, i) => ({
      src: asset(`${base}/${String(i + 1).padStart(2, '0')}.svg`),
      alt: `${name} image ${i + 1}`,
      size,
    })),
  }
}

export const projects: Project[] = [
  {
    slug: 'steppes-on-the-riverfront',
    name: 'Steppes on the Riverfront',
    tags: ['Transit-Oriented Development', 'Complete Streets'],
    role: 'Land-use and transportation analysis; site planning; streetscape concepts; 3D visualizations; graphic communication',
    client: 'Academic studio',
    type: 'Station-area concept, Pico Rivera',
    overview:
      'A conceptual transit-oriented district in Pico Rivera and a reflection on feasibility. The concept pairs a station area with a mixed-use district and a complete-streets corridor.',
    coreIdea: 'Treat mobility and public space as one connected district instead of separate investments.',
    note: 'Conceptual academic study. The assignment emphasized visioning and visual communication; the reflection below covers the questions a professional feasibility process would need to resolve.',
    reflection: {
      title: 'The questions that began after the rendering',
      paragraphs: [
        'The proposal gave us room to think ambitiously. Revisiting it later made the site conditions and surroundings more important: the district was placed within a floodplain and already served a water-management purpose, so adding buildings and rail infrastructure would require much more study and coordination.',
        'That dilemma allowed me to think about the work between a vision and its delivery. A professional process would test environmental compatibility and refine the concept in order to gauge its long-term viability.',
      ],
      nextTitle: 'What I would study next',
      next: [
        'Flood and groundwater performance',
        'Ownership, approvals, and interagency roles',
        'Transit demand and station access',
        'Cost, phasing, and operations',
      ],
    },
    cover: asset('/images/projects/steppes-on-the-riverfront/station.jpg'),
    hero: asset('/images/projects/steppes-on-the-riverfront/station.jpg'),
    gallery: [
      {
        src: asset('/images/projects/steppes-on-the-riverfront/typology.jpg'),
        alt: 'Rendering of a mixed-use building at dusk with people walking past',
        size: 'half',
        aspect: '1 / 1',
        caption: 'Mixed-use building typology',
      },
      {
        src: asset('/images/projects/steppes-on-the-riverfront/density.jpg'),
        alt: 'Diagrams comparing dwelling units per acre and floor-area ratio',
        size: 'half',
        aspect: '1 / 1',
        contain: true,
        caption: 'Density reference: dwelling units per acre and floor-area ratio',
      },
      {
        src: asset('/images/projects/steppes-on-the-riverfront/street-section.jpg'),
        alt: 'Plan-view street sections of the existing 176 ft and proposed 136 ft street',
        size: 'full',
        aspect: '2048 / 545',
        contain: true,
        caption: 'Existing and proposed street section',
      },
    ],
  },
  {
    slug: 'ostro-coffee',
    name: 'Ostro Coffee',
    tags: ['Visual Identity', 'Packaging'],
    role: 'Urban Planning + GIS',
    client: 'Ostro Coffee Co.',
    type: 'Coffee bar',
    overview:
      'Ostro is a seafront coffee bar named after a southern wind, where most cups leave the counter in pairs. The identity leans into that habit, a wave-marked cup, a two-cup carrier, and a wordmark made to be read in passing, not studied.',
    ...images('ostro-coffee', 'Ostro Coffee'),
  },
  {
    slug: 'ovenbird-bakery',
    name: 'Ovenbird Bakery',
    tags: ['Visual Identity', 'Art Direction'],
    role: 'Urban Planning + GIS',
    client: 'Ovenbird Bakery',
    type: 'Neighbourhood bakery',
    overview:
      'A family bakery that opens before sunrise and sells out by noon. The identity borrows from old tiled shopfronts: warm terracotta, a patterned box that works as a gift, and a crest that feels like it has always been there.',
    ...images('ovenbird-bakery', 'Ovenbird Bakery'),
  },
  {
    slug: 'contrada',
    name: 'Contrada',
    tags: ['Packaging', 'Art Direction'],
    role: 'Urban Planning + GIS',
    client: 'Contrada Wines',
    type: 'Sparkling wine',
    overview:
      'Contrada makes small-batch sparkling wine from a single hillside. The packaging keeps the label quiet and the colour loud, so the bottle reads from across a room and still rewards a closer look.',
    ...images('contrada', 'Contrada'),
  },
  {
    slug: 'solene',
    name: 'Solene',
    tags: ['Brand Strategy', 'Digital'],
    role: 'Urban Planning + GIS',
    client: 'Solene Studio',
    type: 'Skincare',
    overview:
      'Solene is a skincare studio built around a single ritual. We defined the positioning first, then built a restrained system of soft neutrals, editorial type and a digital storefront that feels like the treatment room.',
    ...images('solene', 'Solene'),
  },
  {
    slug: 'plump-soda',
    name: 'Plump Soda',
    tags: ['Packaging', 'Art Direction'],
    role: 'Urban Planning + GIS',
    client: 'Plump Beverages',
    type: 'Soft drinks',
    overview:
      'A fruit soda for people who have outgrown fruit soda. Bold, stretched letterforms and a single saturated colour per flavour make the range easy to shop and hard to ignore on a crowded shelf.',
    ...images('plump-soda', 'Plump Soda'),
  },
  {
    slug: 'dusk-chocolate',
    name: 'Dusk Chocolate',
    tags: ['Brand Strategy', 'Packaging'],
    role: 'Urban Planning + GIS',
    client: 'Dusk Confectionery',
    type: 'Chocolate',
    overview:
      'Dusk makes chocolate meant for the end of the day. The brand is built on low light and slow moments: muted olive tones, a script mark, and boxes designed to be opened slowly.',
    ...images('dusk-chocolate', 'Dusk Chocolate'),
  },
]

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug)
}

/** The next `count` projects after `slug`, wrapping around the list. */
export function otherProjects(slug: string, count = 4) {
  const i = projects.findIndex((p) => p.slug === slug)
  return Array.from({ length: Math.min(count, projects.length - 1) }, (_, k) => projects[(i + 1 + k) % projects.length])
}
