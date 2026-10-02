import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

const CursorContext = createContext<(label: string | null) => void>(() => {})

/** Set a label (e.g. "View") on the cursor while hovering an element. */
export function useCursorLabel() {
  const setLabel = useContext(CursorContext)
  return {
    onPointerEnter: (label: string) => setLabel(label),
    onPointerLeave: () => setLabel(null),
  }
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [label, setLabel] = useState<string | null>(null)
  return (
    <CursorContext.Provider value={setLabel}>
      {children}
      <CursorDot label={label} />
    </CursorContext.Provider>
  )
}

function CursorDot({ label }: { label: string | null }) {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[70]"
      style={{ x: sx, y: sy }}
      animate={{ opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="caps flex -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-ink text-[13px] text-paper"
        animate={label ? { width: 76, height: 76 } : { width: 12, height: 12 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
