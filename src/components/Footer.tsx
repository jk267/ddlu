import { site } from '../content/site'
import { RollText } from './RollText'
import { FadeIn } from './Reveal'

const year = new Date().getFullYear()

/** The contact block (email + socials) that closes every page. */
export function Footer() {
  return (
    <footer id="contact" className="page-x pt-[clamp(80px,12vw,180px)] pb-[clamp(48px,5vw,72px)]">
      <FadeIn className="flex flex-col items-center gap-2 text-center font-serif text-contact leading-[1.2] tracking-[-0.04em]">
        <a href={`mailto:${site.email}`} className="group relative before:absolute before:-inset-y-2 before:inset-x-0">
          <RollText>{site.email}</RollText>
        </a>
        <ul className="flex gap-7">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="group relative before:absolute before:-inset-2">
                <RollText>{s.label}</RollText>
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>
      <p className="caps mt-[clamp(48px,6vw,88px)] flex justify-between text-[14px] text-ink-muted">
        <span>
          © {year} {site.name}
        </span>
        <span>{site.role}</span>
      </p>
    </footer>
  )
}
