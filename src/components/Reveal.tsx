import { motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.16, 1, 0.3, 1] as const

const container: Variants = {
  hidden: {},
  visible: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
}

const rise: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 1.1, ease } },
}

type RevealTextProps = {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  className?: string
  stagger?: number
  /** Control playback manually instead of animating when scrolled into view. */
  play?: boolean
  /** Split per character instead of per word. */
  byChar?: boolean
}

/** Words (or characters) slide up from behind a mask as they enter the viewport. */
export function RevealText({ text, as = 'div', className, stagger = 0.04, play, byChar }: RevealTextProps) {
  const Tag = motion[as]
  const words = text.split(' ')
  const trigger =
    play !== undefined
      ? { animate: play ? 'visible' : 'hidden' }
      : { whileInView: 'visible', viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <Tag className={className} aria-label={text} initial="hidden" custom={stagger} variants={container} {...trigger}>
      {words.map((word, i) => (
        <span key={i} aria-hidden className="-my-[0.12em] inline-flex overflow-hidden py-[0.12em] align-top">
          {byChar ? (
            [...word].map((ch, j) => (
              <motion.span key={j} className="inline-block" variants={rise}>
                {ch}
              </motion.span>
            ))
          ) : (
            <motion.span className="inline-block" variants={rise}>
              {word}
            </motion.span>
          )}
          {i < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}

type FadeInProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function FadeIn({ children, className, delay = 0, y = 24 }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}
