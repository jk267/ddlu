// Generates the SVG image placeholders in public/images.
// Run with `npm run placeholders`. Swap any file for a real .jpg/.webp and
// update the path in src/content/projects.ts.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')

const projects = [
  { slug: 'ostro-coffee', name: 'Ostro Coffee', bg: '#e8b8b2', fg: '#3f6fa3', ink: '#fcfaf8' },
  { slug: 'ovenbird-bakery', name: 'Ovenbird Bakery', bg: '#c4643a', fg: '#e9b48f', ink: '#fcfaf8' },
  { slug: 'contrada', name: 'Contrada', bg: '#28402f', fg: '#d9c95a', ink: '#fcfaf8' },
  { slug: 'solene', name: 'Solene', bg: '#e7ddd3', fg: '#5b5552', ink: '#0f0f0f' },
  { slug: 'plump-soda', name: 'Plump Soda', bg: '#1c1b1d', fg: '#b77ad6', ink: '#fcfaf8' },
  { slug: 'dusk-chocolate', name: 'Dusk Chocolate', bg: '#7a7547', fg: '#d8d3b0', ink: '#fcfaf8' },
]

// Each shape is drawn inside a 1000-unit square centred in the canvas.
const shapes = [
  (c) => `<circle cx="500" cy="500" r="300" fill="${c.fg}"/>`,
  (c) => `<path d="M260 820V470a240 240 0 0 1 480 0v350z" fill="${c.fg}"/>`,
  (c) => `<rect x="300" y="170" width="400" height="660" rx="200" fill="${c.fg}"/>`,
  (c) =>
    [0, 1, 2]
      .map((i) => `<rect x="${230 + i * 30}" y="${250 + i * 150}" width="480" height="120" rx="8" fill="${c.fg}" opacity="${1 - i * 0.25}"/>`)
      .join(''),
  (c) => `<path d="M500 160 840 800H160z" fill="${c.fg}"/>`,
  (c) => `<rect x="220" y="220" width="560" height="560" rx="24" fill="${c.fg}" transform="rotate(12 500 500)"/>`,
]

const sizes = {
  cover: [1600, 1150],
  hero: [1600, 925],
  full: [1600, 1100],
  half: [800, 620],
}

// Gallery layout used on project pages: full, half, half, full, half, half, full.
const gallery = ['full', 'half', 'half', 'full', 'half', 'half', 'full']

function svg({ w, h, c, shape, label }) {
  const s = Math.min(w, h) * 0.8
  const tx = (w - s) / 2
  const ty = (h - s) / 2
  const fs = Math.round(Math.max(w, h) / 70)
  const pad = fs * 1.6
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect width="${w}" height="${h}" fill="${c.bg}"/>
<g transform="translate(${tx} ${ty}) scale(${s / 1000})">${shape(c)}</g>
<g font-family="ui-sans-serif, system-ui, -apple-system, Helvetica, Arial, sans-serif" font-size="${fs}" fill="${c.ink}" letter-spacing="0.02em">
<text x="${pad}" y="${h - pad}">${label.toUpperCase()}</text>
<text x="${w - pad}" y="${h - pad}" text-anchor="end">${w} × ${h}</text>
<text x="${pad}" y="${pad + fs * 0.4}" opacity="0.7">IMAGE PLACEHOLDER</text>
</g>
</svg>
`
}

function write(file, content) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}

projects.forEach((c, p) => {
  const dir = join(root, 'projects', c.slug)
  const shapeAt = (i) => shapes[(p + i) % shapes.length]
  const [cw, ch] = sizes.cover
  write(join(dir, 'cover.svg'), svg({ w: cw, h: ch, c, shape: shapeAt(0), label: `${c.name} — cover` }))
  const [hw, hh] = sizes.hero
  write(join(dir, 'hero.svg'), svg({ w: hw, h: hh, c, shape: shapeAt(1), label: `${c.name} — hero` }))
  gallery.forEach((size, i) => {
    const [w, h] = sizes[size]
    const n = String(i + 1).padStart(2, '0')
    write(join(dir, `${n}.svg`), svg({ w, h, c, shape: shapeAt(i + 2), label: `${c.name} — ${n}` }))
  })
})

write(
  join(root, 'portrait.svg'),
  svg({
    w: 912,
    h: 1064,
    c: { bg: '#5e5e5e', fg: '#2b2b2b', ink: '#fcfaf8' },
    shape: (c) => `<circle cx="500" cy="380" r="190" fill="${c.fg}"/><path d="M150 1000c0-230 160-380 350-380s350 150 350 380z" fill="${c.fg}"/>`,
    label: 'Portrait',
  }),
)

console.log('Placeholders written to', root)
