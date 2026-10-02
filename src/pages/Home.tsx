import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowLink } from '../components/ArrowLink'
import { FitText } from '../components/FitText'
import { useLoaded } from '../components/Preloader'
import { ProjectGrid } from '../components/ProjectCard'
import { FadeIn, RevealText } from '../components/Reveal'
import { projects } from '../content/projects'
import { site } from '../content/site'

const ease = [0.16, 1, 0.3, 1] as const

export function Home() {
  return (
    <>
      <title>{`${site.name} — ${site.role}`}</title>
      <Hero />
      <Projects />
      <About />
    </>
  )
}

function Hero() {
  const loaded = useLoaded()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])

  return (
    <section ref={ref} className="page-x relative flex min-h-[max(100svh,560px)] flex-col pt-[50px] pb-6">
      <h1 className="sr-only">
        {site.name}, {site.role}
      </h1>

      <div className="flex flex-1 flex-col justify-center">
        <motion.div style={{ y: titleY }}>
          <FitText className="serif-tight text-ink" label={site.name}>
            <RevealText text={site.name} byChar play={loaded} stagger={0.05} className="inline" />
          </FitText>
        </motion.div>
      </div>

      <motion.div
        className="grid items-end gap-8 pt-10 md:mt-auto md:grid-cols-3 md:gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={loaded ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.2, ease, delay: 0.5 }}
      >
        <p className="caps max-w-[420px] text-[16px] leading-[1.3] text-ink md:text-[18px]">{site.intro}</p>
        <ArrowLink href="#contact" className="md:col-start-3">
          Let’s talk
        </ArrowLink>
      </motion.div>
    </section>
  )
}

function Projects() {
  return (
    <section className="page-x pt-[clamp(80px,10.5vw,150px)]" aria-label="Selected projects">
      <RevealText
        as="h2"
        text="Selected projects"
        className="serif-tight mb-[clamp(24px,3.5vw,52px)] text-display"
      />
      <ProjectGrid projects={projects} />
    </section>
  )
}

function About() {
  return (
    <section className="page-x pt-[clamp(120px,20vw,290px)]" aria-label="About">
      <RevealText as="h2" text={site.about.statement} stagger={0.018} className="serif-tight text-statement" />
      <div className="mt-[clamp(32px,4vw,56px)] grid gap-6 md:grid-cols-3">
        <FadeIn className="md:col-start-2">
          <div className="aspect-[456/532] overflow-hidden bg-sand">
            <img
              src={site.about.portrait}
              alt={`Portrait of ${site.name}`}
              loading="lazy"
              className="h-full w-full object-cover grayscale"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="flex max-w-[440px] flex-col gap-5">
          {site.about.paragraphs.map((p) => (
            <p key={p.slice(0, 16)} className="caps text-[16px] text-ink-muted">
              {p}
            </p>
          ))}
          <ArrowLink href="#contact" className="mt-4">
            Let’s talk
          </ArrowLink>
        </FadeIn>
      </div>
    </section>
  )
}
