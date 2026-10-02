/** Text that rolls up to a duplicate copy when its `group` parent is hovered. */
export function RollText({ children }: { children: string }) {
  return (
    <span className="relative -mb-[0.2em] inline-flex overflow-hidden pb-[0.2em] align-top">
      <span className="inline-block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  )
}
