import { ArrowLink } from '../components/ArrowLink'
import { RevealText } from '../components/Reveal'
import { site } from '../content/site'

export function NotFound() {
  return (
    <section className="page-x flex min-h-[70svh] flex-col justify-end pt-[50px]">
      <title>{`Page not found — ${site.name}`}</title>
      <RevealText as="h1" text="Page not found" play className="serif-tight text-display" />
      <p className="caps mt-6 max-w-[440px] text-[16px] text-ink-muted">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <ArrowLink href="/" className="mt-10 max-w-[456px]">
        Back home
      </ArrowLink>
    </section>
  )
}
