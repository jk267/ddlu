import { site } from '../content/site'
import { FitText } from './FitText'
import { RollText } from './RollText'
import { FadeIn, RevealText } from './Reveal'

const year = new Date().getFullYear()

/** The oversized "Let's Talk" contact block that closes every page. */
export function Footer() {
  return (
    <footer id="contact" className="page-x pt-[clamp(120px,20vw,300px)] pb-[clamp(48px,5vw,72px)]">
      <FitText className="serif-tight text-ink" label="Let’s Talk">
        <RevealText text="Let’s Talk" byChar stagger={0.035} className="inline" />
      </FitText>
      <FadeIn className="mt-[clamp(32px,4vw,56px)] flex flex-col items-center gap-2 text-center font-serif text-contact leading-[1.2] tracking-[-0.04em]">
        <a href={`mailto:${site.email}`} className="group">
          <RollText>{site.email}</RollText>
        </a>
        <ul className="flex gap-7">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="group">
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
