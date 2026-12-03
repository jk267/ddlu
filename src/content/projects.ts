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

export type Translation = {
  title: string
  rows: { finding: string; response: string }[]
}

export type Project = {
  slug: string
  name: string
  tags: string[]
  role: string
  client: string
  type: string
  overview: string
  /** One-line takeaway shown on the project card. */
  summary?: string
  /** Optional one-line thesis shown under the overview. */
  coreIdea?: string
  /** Optional note on the nature of the work, e.g. academic study. */
  note?: string
  /** Short bulleted findings shown next to the overview. */
  highlights?: { title: string; items: string[] }
  /** Site finding -> design response pairs. */
  translation?: Translation
  reflection?: Reflection
  cover: string
  /** Show the whole cover on this colour instead of cropping it to the card (for maps and wide renders). */
  coverBackground?: string
  hero: string
  gallery: GalleryImage[]
}

/* Placeholder helper, used only by the commented-out placeholder projects below.
   Uncomment together with them to restore.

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
*/

export const projects: Project[] = [
  {
    slug: 'steppes-on-the-riverfront',
    summary:
      'A station-area concept that treats mobility and public space as one district, plus a reflection on feasibility.',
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
    slug: 'student-grove',
    summary:
      'Four site findings from South Garey Avenue, each translated into a design response.',
    name: 'The Student Grove',
    tags: ['Placemaking', 'Community Research'],
    role: 'Environmental analysis; oral-history research and analysis; historical and future-development research; site analysis; collaborative design; site sections; assembly diagram; editing',
    client: 'Academic studio (team project)',
    type: 'Placemaking proposal, South Garey Ave, Pomona',
    overview: 'Evidence-based placemaking along South Garey Avenue in Pomona.',
    coreIdea:
      'The project examined a network of schools and community resources along South Garey Avenue. The team combined transportation and land-use analysis with research and field observations before developing a placemaking proposal.',
    translation: {
      title: 'Design translation',
      rows: [
        {
          finding: 'Extreme heat and limited shade',
          response: 'Tree canopy, covered study seating, and rest areas throughout the site',
        },
        {
          finding: 'Few free destinations for youth',
          response: 'A flexible stage, recreation, community gardens, and space to spend time',
        },
        {
          finding: 'Need for educational support',
          response: 'A direct physical connection to the adjacent Youth and Family Club',
        },
        {
          finding: 'Access barriers in the corridor',
          response: 'Flat pathways, ramped stage access, lighting, and a safer bicycle concept',
        },
      ],
    },
    cover: asset('/images/projects/student-grove/cover.jpg'),
    coverBackground: '#ffffff',
    hero: asset('/images/projects/student-grove/hero.jpg'),
    gallery: [
      {
        src: asset('/images/projects/student-grove/study-area.jpg'),
        alt: 'Land-use map of the study area along South Garey Avenue, with bus route and bike lane',
        size: 'half',
        aspect: '1 / 1',
        contain: true,
        caption: 'Study area: land use, bus route and bike lane',
      },
      {
        src: asset('/images/projects/student-grove/proposed-design.jpg'),
        alt: 'Axonometric of the proposed park with callouts for study seating, lighting, tree cover, pathing and access ramps',
        size: 'half',
        aspect: '1 / 1',
        contain: true,
        caption: 'Proposed design',
      },
    ],
  },
  {
    slug: 'santa-ana-nighttime-crashes',
    summary:
      'Five nighttime hotspots mapped; 9.6% of nighttime victims killed or seriously injured vs. about 2.1% by day.',
    name: 'Nighttime Crash Patterns and Hotspots in Santa Ana',
    tags: ['GIS', 'Transportation Safety'],
    role: 'GIS analysis: crash-density mapping, spatial joins, and hotspot identification',
    client: 'URP4350L, Assignment 2',
    type: 'GIS safety analysis, Santa Ana',
    overview:
      'A GIS-based transportation safety analysis examining how nighttime crashes are spatially distributed across Santa Ana compared with daytime crashes.',
    coreIdea:
      'The project asks whether nighttime crashes form distinct spatial patterns and what factors may help explain those concentrations. Five arterial intersections were identified as nighttime hotspots, with nighttime crashes making up roughly 58–75% of crashes within their 500-foot study areas.',
    highlights: {
      title: 'Key findings',
      items: [
        'Identified five nighttime crash hotspots using crash-density mapping and consistent 500-foot study areas.',
        'Compared daytime vs. nighttime collision patterns using spatial joins and crash attributes.',
        'Found greater DUI involvement at night, while unsafe speed occurred substantially in both periods.',
        'Found substantially more severe nighttime outcomes: 9.6% of nighttime victims were killed or seriously injured versus about 2.1% during the day.',
      ],
    },
    cover: asset('/images/projects/santa-ana-nighttime-crashes/cover.jpg'),
    coverBackground: '#212224',
    hero: asset('/images/projects/santa-ana-nighttime-crashes/hero.jpg'),
    gallery: [
      {
        src: asset('/images/projects/santa-ana-nighttime-crashes/overall.jpg'),
        alt: 'Kernel density map of all crashes in Santa Ana',
        size: 'full',
        aspect: '2048 / 1583',
        caption: 'Figure 1. Overall crash density in Santa Ana',
      },
      {
        src: asset('/images/projects/santa-ana-nighttime-crashes/daytime.jpg'),
        alt: 'Kernel density map of daytime crashes in Santa Ana',
        size: 'half',
        aspect: '2048 / 1583',
        caption: 'Figure 2a. Daytime crash density',
      },
      {
        src: asset('/images/projects/santa-ana-nighttime-crashes/nighttime.jpg'),
        alt: 'Kernel density map of nighttime crashes in Santa Ana',
        size: 'half',
        aspect: '2048 / 1583',
        caption: 'Figure 2b. Nighttime crash density',
      },
      {
        src: asset('/images/projects/santa-ana-nighttime-crashes/hotspots.jpg'),
        alt: 'Nighttime crash hotspots with five 500-foot study areas',
        size: 'full',
        aspect: '2048 / 1583',
        contain: true,
        caption: 'Figure 3. Nighttime crash hotspots and 500-foot study areas',
      },
    ],
  },
  {
    slug: 'pasadena-safety-plan',
    summary:
      'Orange Grove Blvd corridor study: leading pedestrian intervals at three intersections estimated to cut eligible pedestrian crashes 13% over ten years.',
    name: 'Pasadena Safety Plan and Analysis',
    tags: ['GIS', 'Safety Modeling'],
    role: 'GIS analysis and safety modeling: crash-density mapping, spatial joins, crash-pattern analysis, and Python visualization',
    client: 'URP4350, Final Research Project',
    type: 'Pedestrian and bicycle safety, Pasadena',
    overview:
      'A transportation safety study using SWITRS crash records from 2020–2024 to identify pedestrian and bicycle crash concentrations in Pasadena and evaluate potential improvements along Orange Grove Boulevard.',
    coreIdea:
      'The project connects citywide crash mapping with a detailed corridor analysis to identify recurring conflicts and recommend targeted improvements. Published crash modification factors were used to estimate potential safety benefits, with Python visualizing the ten-year scenarios.',
    highlights: {
      title: 'Key findings',
      items: [
        'Examined 29 corridor crashes: 18 pedestrian and 11 bicycle, including six fatal or serious-injury crashes.',
        'Found that turning vehicles were involved in 90% of the 10 pedestrian intersection-crosswalk crashes.',
        'Identified broadside collisions as 81.8% of bicycle crashes.',
        'Proposed leading pedestrian intervals at three intersections. The scenario estimated 13% fewer eligible pedestrian crashes, or approximately three prevented over ten years, subject to site suitability and modeling assumptions.',
      ],
    },
    cover: asset('/images/projects/pasadena-safety-plan/cover.jpg'),
    coverBackground: '#ffffff',
    hero: asset('/images/projects/pasadena-safety-plan/hero.jpg'),
    gallery: [
      {
        src: asset('/images/projects/pasadena-safety-plan/concentrations.jpg'),
        alt: 'Hexagon map of pedestrian and bicycle crash concentrations in Pasadena, with an inset of the Orange Grove Boulevard hotspot',
        size: 'full',
        aspect: '2048 / 1583',
        caption: 'Figure 1. Pedestrian and bicycle crash concentrations',
      },
      {
        src: asset('/images/projects/pasadena-safety-plan/pedestrian-density.jpg'),
        alt: 'Kernel density map of pedestrian crashes in Pasadena, with an inset of the Orange Grove Boulevard hotspot',
        size: 'half',
        aspect: '2048 / 1583',
        caption: 'Figure 2a. Pedestrian crash density',
      },
      {
        src: asset('/images/projects/pasadena-safety-plan/bicycle-density.jpg'),
        alt: 'Kernel density map of bicycle crashes in Pasadena, with an inset of the Orange Grove Boulevard hotspot',
        size: 'half',
        aspect: '2048 / 1583',
        caption: 'Figure 2b. Bicycle crash density',
      },
      {
        src: asset('/images/projects/pasadena-safety-plan/lpi-scenario.png'),
        alt: 'Line chart of cumulative expected pedestrian crashes over ten years on Orange Grove, with and without proposed leading pedestrian intervals: 20.0 versus 17.4',
        size: 'full',
        aspect: '2048 / 1331',
        contain: true,
        caption: 'Figure 3. Ten-year pedestrian crash scenario with proposed leading pedestrian intervals',
      },
    ],
  },
  /* Placeholder projects (kept for reference; uncomment to restore, along with images() above):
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
  */
]

export function getProject(slug: string | undefined) {
  return projects.find((p) => p.slug === slug)
}

/** The next `count` projects after `slug`, wrapping around the list. */
export function otherProjects(slug: string, count = 4) {
  const i = projects.findIndex((p) => p.slug === slug)
  return Array.from({ length: Math.min(count, projects.length - 1) }, (_, k) => projects[(i + 1 + k) % projects.length])
}
