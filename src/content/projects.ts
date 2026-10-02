export type GalleryImage = {
  src: string
  alt: string
  /** `full` spans the whole row, `half` sits next to another half. */
  size: 'full' | 'half'
}

export type Project = {
  slug: string
  name: string
  tags: string[]
  role: string
  client: string
  type: string
  overview: string
  cover: string
  hero: string
  gallery: GalleryImage[]
}

const layout: GalleryImage['size'][] = ['full', 'half', 'half', 'full', 'half', 'half', 'full']

// Placeholder images live in public/images/projects/<slug>/. Drop real images in
// and update the paths below (any format works: .jpg, .webp, .avif, .svg).
function images(slug: string, name: string) {
  const base = `/images/projects/${slug}`
  return {
    cover: `${base}/cover.svg`,
    hero: `${base}/hero.svg`,
    gallery: layout.map((size, i) => ({
      src: `${base}/${String(i + 1).padStart(2, '0')}.svg`,
      alt: `${name} image ${i + 1}`,
      size,
    })),
  }
}

export const projects: Project[] = [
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
