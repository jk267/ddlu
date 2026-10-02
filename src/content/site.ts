import { asset } from '../lib/asset'

// All site-wide copy lives here. Replace the placeholder values with your own.
export const site = {
  name: 'Darilyn Lu',
  role: 'Urban Planning + GIS',
  timezone: 'GMT-7',
  email: 'darilynlu@gmail.com',
  intro:
    'I am an Urban and Regional Planning student at Cal Poly Pomona, minoring in GIS. I combine fieldwork, research and visuals.',
  about: {
    statement:
      'I’m Darilyn Lu, an urban planning student at Cal Poly Pomona with a GIS minor. I study how cities work, who they work for, and how better design and data can make them fairer.',
    paragraphs: [
      'I start with the place: walking the site, talking to the people who use it, and mapping what I find. The analysis comes easier once I understand how a street, a bus stop or a block actually gets used.',
      'Outside of class I take the long way home when it passes a building or public space I like, which is most of the time. I keep a running map of the ones worth going back to.',
    ],
    portrait: asset('images/portrait.svg'),
  },
  socials: [
    { label: 'X', href: 'https://x.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/darilyn-lu' },
  ],
}
