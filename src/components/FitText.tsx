import { useLayoutEffect, useRef, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  /** Accessible text, used when children are split into animated letters. */
  label?: string
  /**
   * Letter spacing in em. Set on the scaled line itself: an em value set on an
   * ancestor would resolve against the ancestor's font size and not scale.
   */
  tracking?: number
}

/** Scales a single line of text so it exactly fills its container's width. */
export function FitText({ children, className = '', label, tracking = -0.04 }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = box.current
    const span = line.current
    if (!el || !span) return
    const fit = () => {
      const target = el.clientWidth
      // Skip when already fitted, so observing the span doesn't loop.
      if (!target || Math.abs(span.offsetWidth - target) < 1) return
      span.style.fontSize = '100px'
      const width = span.offsetWidth
      if (width) span.style.fontSize = `${(target / width) * 100}px`
    }
    fit()
    // Re-fit on container resize and when the web font swaps in.
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    ro.observe(span)
    document.fonts?.addEventListener('loadingdone', fit)
    return () => {
      ro.disconnect()
      document.fonts?.removeEventListener('loadingdone', fit)
    }
  }, [])

  return (
    <div ref={box} className={className} aria-label={label} role={label ? 'heading' : undefined}>
      <span
        ref={line}
        className="inline-block whitespace-nowrap"
        // Pad by the trailing negative tracking so the last glyph isn't cropped.
        style={{ letterSpacing: `${tracking}em`, paddingRight: `${Math.max(0, -tracking)}em` }}
        aria-hidden={label ? true : undefined}
      >
        {children}
      </span>
    </div>
  )
}
