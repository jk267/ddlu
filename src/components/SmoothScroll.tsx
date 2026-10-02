import { ReactLenis } from 'lenis/react'
import type { ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <ReactLenis root options={{ lerp: reduced ? 1 : 0.1, smoothWheel: !reduced }}>
      {children}
    </ReactLenis>
  )
}
