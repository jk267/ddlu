import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowLink } from '../components/ArrowLink'
import { FitText } from '../components/FitText'
import { HeroMap, MobileRoute } from '../components/HeroMap'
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
      <Snapshot />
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
      <HeroMap play={loaded} />
      <h1 className="sr-only">
        {site.name}, {site.role}
      </h1>

      <div className="relative z-10 flex flex-1 flex-col justify-center">
        <motion.div style={{ y: titleY }}>
          <FitText className="serif-tight text-ink" label={site.name}>
            <RevealText text={site.name} byChar play={loaded} stagger={0.05} className="inline" />
          </FitText>
          <MobileRoute play={loaded} />
        </motion.div>
      </div>

      <motion.div
        className="relative z-10 grid items-end gap-8 pt-10 md:mt-auto md:grid-cols-3 md:gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={loaded ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 1.2, ease, delay: 0.5 }}
      >
        <p className="max-w-[460px] text-balance text-[17px] leading-[1.4] text-ink md:text-[19px]">{site.intro}</p>
        <div className="flex flex-col gap-4 md:col-start-3">
          <p className="caps flex items-center gap-2 text-[13px] text-ink-muted">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {site.lookingFor.status}
          </p>
          <p className="max-w-[420px] text-[17px] leading-[1.4] text-ink">{site.lookingFor.text}</p>
          <ArrowLink href={`mailto:${site.email}`}>Get in touch</ArrowLink>
        </div>
      </motion.div>
    </section>
  )
}

function Snapshot() {
  return (
    <section className="page-x pt-[clamp(48px,6vw,88px)]" aria-label="At a glance">
      <FadeIn>
        {/* Phones: a ruled list (label left, value right). Desktop: four columns under dark rules. */}
        <dl className="border-b border-ink-line md:grid md:grid-cols-4 md:gap-x-6 md:border-b-0">
          {site.snapshot.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-[6.75rem_1fr] gap-x-4 border-t border-ink-line py-3.5 md:block md:border-ink md:pt-3 md:pb-0"
            >
              <dt className="caps flex items-start gap-2 pt-[3px] text-[12px] text-ink-muted md:items-center md:pt-0">
                <span className="mt-[5px] size-1.5 shrink-0 rounded-full bg-accent md:mt-0" aria-hidden />
                {item.label}
              </dt>
              <dd className="text-[16px] leading-[1.35] text-ink md:mt-2 md:text-[17px] md:leading-[1.3]">{item.value}</dd>
            </div>
          ))}
        </dl>
      </FadeIn>
    </section>
  )
}

function Projects() {
  return (
    <section className="page-x pt-[clamp(80px,10.5vw,150px)]" aria-label="Selected work">
      <RevealText
        as="h2"
        text="Selected work"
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
              className="h-full w-full object-cover object-[50%_25%]"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="flex max-w-[480px] flex-col gap-5">
          {site.about.paragraphs.map((p) => (
            <p key={p.slice(0, 16)} className="text-[17px] leading-[1.55] text-ink/80">
              {p}
            </p>
          ))}
          <ArrowLink href={`mailto:${site.email}`} className="mt-4">
            Get in touch
          </ArrowLink>
        </FadeIn>
      </div>
    </section>
  )
}
