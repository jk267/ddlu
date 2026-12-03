import { Link } from 'react-router-dom'
import type { Project } from '../content/projects'
import { useCursorLabel } from './Cursor'
import { FadeIn } from './Reveal'

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const cursor = useCursorLabel()
  const contain = Boolean(project.coverBackground)

  return (
    <FadeIn delay={(index % 2) * 0.08}>
      <Link
        to={`/projects/${project.slug}`}
        className="group block"
        onPointerEnter={() => cursor.onPointerEnter('View')}
        onPointerLeave={cursor.onPointerLeave}
        onClick={cursor.onPointerLeave}
      >
        <div
          className="relative aspect-[698/502] overflow-hidden rounded-[2px] bg-sand"
          style={contain ? { backgroundColor: project.coverBackground } : undefined}
        >
          {/* Blurred backdrop revealed on hover */}
          <img
            src={project.cover}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 blur-xl transition-[opacity,transform] duration-700 ease-out-expo group-hover:scale-100 group-hover:opacity-100"
          />
          <img
            src={project.cover}
            alt={project.name}
            loading="lazy"
            className={`relative h-full w-full ${contain ? 'object-contain' : 'object-cover'} transition-transform duration-700 ease-out-expo group-hover:scale-[0.52]`}
          />
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-y-1 sm:grid-cols-[44.7%_1fr] sm:items-baseline">
          <h3 className="caps text-[16px] text-ink">{project.name}</h3>
          <ul className="flex flex-wrap gap-x-3 caps text-[14px] text-ink-muted">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        {project.summary && (
          <p className="mt-2 max-w-[560px] text-[15px] leading-[1.4] text-ink-muted">{project.summary}</p>
        )}
      </Link>
    </FadeIn>
  )
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-x-5 gap-y-6 md:grid-cols-2 md:gap-y-5">
      {projects.map((p, i) => (
        <ProjectCard key={p.slug} project={p} index={i} />
      ))}
    </div>
  )
}
