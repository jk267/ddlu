/** Resolve a path under `public/` against the deploy base (e.g. `/ddlu/` on GitHub Pages). */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
