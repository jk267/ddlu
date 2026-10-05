import { useLenis } from 'lenis/react'
import { Link } from 'react-router-dom'
import { asset } from '../lib/asset'
import { site } from '../content/site'
import { RollText } from './RollText'

export function Header() {
  const lenis = useLenis()

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-[2px] page-x">
      <div className="grid h-[50px] grid-cols-2 items-center gap-6 md:grid-cols-3">
        <Link to="/" className="group relative font-serif text-[20px] leading-none tracking-[-0.04em] before:absolute before:-inset-y-3 before:inset-x-0" aria-label={`${site.name}, home`}>
          <RollText>{site.name}</RollText>
        </Link>
        <p className="caps hidden text-[16px] text-ink-muted md:block">{site.role}</p>
        <div className="flex items-center justify-end gap-6 md:justify-between">
          <p className="caps hidden text-[16px] text-ink-muted md:block">{site.timezone}</p>
          {site.resume && (
            <a href={asset(site.resume)} target="_blank" rel="noreferrer" className="group caps relative text-[16px] text-ink before:absolute before:-inset-3">
              <RollText>Résumé</RollText>
            </a>
          )}
          <a
            href="#contact"
            onClick={(e) => {
              if (!lenis) return
              e.preventDefault()
              lenis.scrollTo('#contact', { duration: 1.4 })
            }}
            className="group caps relative text-[16px] text-ink before:absolute before:-inset-3"
          >
            <RollText>Contact</RollText>
          </a>
        </div>
      </div>
    </header>
  )
}
