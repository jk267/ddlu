import { asset } from '../lib/asset'

// All site-wide copy lives here. Replace the placeholder values with your own.
export const site = {
  name: 'Darilyn Lu',
  role: 'Urban Planning + GIS',
  timezone: 'Southern California',
  email: 'darilynlu@gmail.com',
  // Put your PDF at public/resume.pdf and set this to 'resume.pdf' to show a Résumé link in the header.
  resume: '',
  intro: 'Aspiring planner studying urban and regional planning at Cal Poly Pomona.',
  // Edit this to match what you're actually looking for.
  lookingFor: {
    status: 'Open to opportunities',
    text: 'Seeking planning internships and entry-level roles, especially in transportation, GIS and infrastructure.',
  },
  snapshot: [
    { label: 'Education', value: 'Cal Poly Pomona' },
    { label: 'Area of study', value: 'Urban & Regional Planning, GIS minor' },
    { label: 'Interests', value: 'Transportation, infrastructure systems, spatial analysis' },
    { label: 'Skills & tools', value: 'ArcGIS, SketchUp, fieldwork' },
  ],
  about: {
    statement:
      'I became interested in planning because I was fascinated by cities. What kept me interested was realizing how complicated they actually are.',
    paragraphs: [
      'The more I studied planning, the more I questioned ideas that looked good on paper. Where would people actually walk? Would anyone realistically take transit here? Who depends on this place now?',
      'I focus on transportation and infrastructure systems, using GIS and spatial analysis to understand them, and I’m just as interested in how that information becomes a decision. I’m still early in my career. More than anything, I want to become a planner with good judgment: someone who can imagine what a place could become while understanding what it takes to make it work in the real world.',
    ],
    portrait: asset('images/portrait.jpg'),
  },
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/darilyn-lu' },
  ],
}
