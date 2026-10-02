const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

/** Fixed film-grain overlay across the whole viewport. */
export function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed -inset-[50%] z-[60] h-[200%] w-[200%] animate-[grain_1s_steps(6)_infinite] opacity-[0.07]"
      style={{ backgroundImage: noise }}
    />
  )
}
