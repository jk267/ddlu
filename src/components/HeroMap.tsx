import { motion } from 'motion/react'

const W = 1440
const H = 900

// Small seeded PRNG so the "street grid" is irregular but identical on every render.
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function streets() {
  const rand = rng(7)
  const lines: string[] = []
  const ys = [110, 300, 470, 650, 820]
  const xs = [130, 320, 545, 760, 985, 1195, 1395]
  for (const y of ys) {
    const a = Math.round(rand() * 260)
    const b = W - Math.round(rand() * 260)
    lines.push(`M${a} ${y}H${b}`)
  }
  for (const x of xs) {
    const a = Math.round(rand() * 200)
    const b = H - Math.round(rand() * 200)
    lines.push(`M${x} ${a}V${b}`)
  }
  // One diagonal arterial cutting across the grid.
  lines.push(`M180 ${H}L930 0`)
  return lines.join('')
}

const grid = streets()
const river = 'M-20 175C300 95 520 235 860 155S1230 65 1460 135'
const transit = 'M-10 705H360L440 645H1000L1070 705H1450'
// Phones show only the middle ~415 units of the map, so they get their own shorter route
// that sits in the gap between the name and the intro text.
const transitMobile = 'M500 560H640L700 500H800L860 560H940'
const stationsMobile: [number, number][] = [
  [640, 560],
  [700, 500],
  [800, 500],
  [860, 560],
]
const stations: [number, number][] = [
  [360, 705],
  [440, 645],
  [720, 645],
  [1000, 645],
  [1070, 705],
]

/** Faint city-map backdrop for the hero: street grid, a river and a transit line that draws itself. */
export function HeroMap({ play }: { play: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_72%,transparent)]"
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <path d={river} fill="none" stroke="#0f0f0f" strokeOpacity="0.03" strokeWidth="22" strokeLinecap="round" />
        <path d={grid} fill="none" stroke="#0f0f0f" strokeOpacity="0.055" strokeWidth="1" />
        {/* Desktop route. Hidden on phones, where it would run through the intro text. */}
        <g className="hidden md:block">
        <motion.path
          d={transit}
          fill="none"
          stroke="#f0b429"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={play ? { pathLength: 1 } : undefined}
          transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
        />
        {stations.map(([x, y], i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={y}
            r="5.5"
            fill="#fcfaf8"
            stroke="#0f0f0f"
            strokeWidth="1.5"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={play ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.4 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        ))}
        </g>
        <g className="md:hidden">
          <motion.path
            d={transitMobile}
            fill="none"
            stroke="#f0b429"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={play ? { pathLength: 1 } : undefined}
            transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
          />
          {stationsMobile.map(([x, y], i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={y}
              r="5.5"
              fill="#fcfaf8"
              stroke="#0f0f0f"
              strokeWidth="1.5"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={play ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.5, delay: 0.8 + i * 0.4 }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
