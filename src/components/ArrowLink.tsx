import type { MouseEvent } from 'react'
import { useLenis } from 'lenis/react'
import { Link } from 'react-router-dom'
import { RollText } from './RollText'

type Props = {
  href: string
  children: string
  className?: string
}

/** Full-width uppercase link with an underline and a trailing arrow. */
export function ArrowLink({ href, children, className = '' }: Props) {
  const lenis = useLenis()
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#') && lenis) {
      e.preventDefault()
      lenis.scrollTo(href, { duration: 1.4 })
    }
  }

  const classes = `group relative flex items-center before:absolute before:inset-x-0 before:-inset-y-2.5 justify-between pb-1 caps text-[20px] leading-[1.2] text-ink ${className}`
  const content = (
    <>
      <RollText>{children}</RollText>
      <svg
        viewBox="0 0 16 16"
        className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden
      >
        <path d="M1 8h13M9 3l5 5-5 5" />
      </svg>
      <span className="absolute inset-x-0 bottom-0 h-px bg-ink/25" />
      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-100 bg-ink transition-transform duration-700 ease-out-expo group-hover:origin-right group-hover:scale-x-0" />
    </>
  )

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <a href={href} onClick={onClick} className={classes}>
      {content}
    </a>
  )
}
