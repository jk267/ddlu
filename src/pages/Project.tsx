import { motion } from 'motion/react'
import { useParams } from 'react-router-dom'
import { ProjectGrid } from '../components/ProjectCard'
import { FadeIn, RevealText } from '../components/Reveal'
import { getProject, otherProjects } from '../content/projects'
import { site } from '../content/site'
import { NotFound } from './NotFound'

const ease = [0.16, 1, 0.3, 1] as const

export function Project() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const details = [
    { label: 'Role', value: project.role },
    { label: 'Client', value: project.client },
    { label: 'Project type', value: project.type },
  ]

  return (
    <article className="page-x pt-[50px]">
      <title>{`${project.name} — ${site.name}`}</title>
      <meta name="description" content={project.overview} />

      <RevealText
        as="h1"
        text={project.name}
        play
        stagger={0.08}
        className="serif-tight pt-[clamp(40px,4.2vw,64px)] text-display"
      />

      <div className="mt-[clamp(24px,2.8vw,40px)] aspect-[1416/818] overflow-hidden bg-sand">
        <motion.img
          src={project.hero}
          alt={`${project.name} hero image`}
          className="h-full w-full object-cover"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease, delay: 0.15 }}
        />
      </div>

      <FadeIn className="mt-[clamp(48px,6vw,84px)] grid gap-10 md:grid-cols-3 md:gap-6">
        <dl className="flex flex-col gap-5">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="caps text-[16px] text-ink-muted">{d.label}</dt>
              <dd className="caps mt-1 text-[16px] text-ink">{d.value}</dd>
            </div>
          ))}
        </dl>
        <div className="md:col-span-2">
          <h2 className="caps text-[16px] text-ink-muted">Project overview</h2>
          <p className="caps mt-1 max-w-[660px] text-[16px] text-ink">{project.overview}</p>
        </div>
      </FadeIn>

      <div className="mt-[clamp(48px,4.5vw,64px)] grid gap-6 md:grid-cols-2">
        {project.gallery.map((img) => (
          <FadeIn key={img.src} className={img.size === 'full' ? 'md:col-span-2' : ''}>
            <div className={`overflow-hidden bg-sand ${img.size === 'full' ? 'aspect-[16/11]' : 'aspect-[80/62]'}`}>
              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </FadeIn>
        ))}
      </div>

      <section className="pt-[clamp(100px,11vw,160px)]" aria-label="Other projects">
        <RevealText as="h2" text="Other projects" className="serif-tight mb-[clamp(24px,2vw,32px)] text-display" />
        <ProjectGrid projects={otherProjects(project.slug)} />
      </section>
    </article>
  )
}
