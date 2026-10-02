import { animate, AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useLenis } from 'lenis/react'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { projects } from '../content/projects'
import { site } from '../content/site'

const LoaderContext = createContext(true)

/** True once the intro loader has finished (or was skipped). */
export function useLoaded() {
  return useContext(LoaderContext)
}

const SEEN_KEY = 'preloader-seen'
const DURATION = 2.4
const images = projects.map((p) => p.cover)

// Where the thumbnail card jumps to on each image change (percent of viewport).
const spots = [
  { x: 62, y: 18 },
  { x: 18, y: 64 },
  { x: 70, y: 58 },
  { x: 30, y: 22 },
  { x: 46, y: 42 },
  { x: 12, y: 30 },
]

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const [loaded, setLoaded] = useState(() => reduced || sessionStorage.getItem(SEEN_KEY) === '1')
  const lenis = useLenis()

  useEffect(() => {
    if (loaded) lenis?.start()
    else lenis?.stop()
  }, [lenis, loaded])

  const finish = useCallback(() => {
    sessionStorage.setItem(SEEN_KEY, '1')
    setLoaded(true)
  }, [])

  return (
    <LoaderContext.Provider value={loaded}>
      {children}
      <AnimatePresence>{!loaded && <Preloader key="preloader" onDone={finish} />}</AnimatePresence>
    </LoaderContext.Provider>
  )
}

function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)
  const index = Math.min(images.length - 1, Math.floor((progress / 100) * images.length))
  const spot = spots[index % spots.length]

  useEffect(() => {
    // Preload the covers so the project grid is ready when the loader leaves.
    images.forEach((src) => {
      new Image().src = src
    })
    const controls = animate(0, 100, {
      duration: DURATION,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setProgress(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    })
    return () => controls.stop()
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[55] bg-paper"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      role="progressbar"
      aria-label="Loading"
      aria-valuenow={progress}
    >
      <div
        className="absolute w-[min(146px,36vw)] transition-[left,top] duration-0"
        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
      >
        <div className="aspect-[146/96] overflow-hidden bg-sand">
          <img src={images[index]} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="caps mt-1.5 flex items-center gap-2 text-[10px] text-ink">
          <span className="whitespace-nowrap">{site.name}</span>
          <span className="h-px flex-1 bg-ink/60" />
          <span className="w-[3ch] text-right tabular-nums">{progress}%</span>
        </div>
      </div>
    </motion.div>
  )
}
