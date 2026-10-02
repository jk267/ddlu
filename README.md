# Darilyn Lu — portfolio

A front-end-only React recreation of the [Kai Marlow Framer template](https://kaimarlow.framer.website/): a brand designer portfolio with a loader, project pages, and an oversized contact footer.

## Stack

| Purpose | Library |
| --- | --- |
| Build / dev server | [Vite](https://vite.dev) + React 19 + TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) (tokens in `src/index.css`) |
| Animation | [Motion](https://motion.dev) (`motion/react`) |
| Smooth scrolling | [Lenis](https://lenis.darkroom.engineering) |
| Routing | [React Router](https://reactrouter.com) |
| Fonts | [Gambarino](https://www.fontshare.com/fonts/gambarino) (serif) + [Switzer](https://www.fontshare.com/fonts/switzer) (sans), self-hosted from Fontshare (free for commercial use) |

## Getting started

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build
```

## Editing content

Everything you'll want to change lives in two files:

- `src/content/site.ts` — name, role, timezone, intro, about text, portrait, email, socials.
- `src/content/projects.ts` — the project list (name, tags, role, client, type, overview, images).

### Images

All images are placeholders in `public/images/`:

```
public/images/portrait.svg                       912 × 1064
public/images/projects/<slug>/cover.svg          1600 × 1150  (grid card, loader)
public/images/projects/<slug>/hero.svg           1600 × 925   (top of project page)
public/images/projects/<slug>/01.svg … 07.svg    gallery: full 1600 × 1100, half 800 × 620
```

Drop real images in (`.jpg`/`.webp`/`.avif`) and update the paths in `src/content/projects.ts`. Keep the rough aspect ratios above for the layout to match. Regenerate the placeholders with `npm run placeholders`.

## Design tokens

| Token | Value |
| --- | --- |
| Ink | `#0f0f0f` (muted: 70% alpha) |
| Paper | `#fcfaf8` |
| Sand | `#ece8df` (image loading background) |
| Page gutter | 12px; 3-column grid with 24px gaps |
| Display heading | Gambarino, 104px @ 1440, −0.04em, line-height 1 |
| Body / labels | Switzer, uppercase, 16–20px, −0.02em |

## Structure

```
src/
  components/   Header, Footer, Preloader, ProjectCard, Cursor, Grain,
                FitText (fills container width), Reveal (text/fade reveals),
                RollText (hover text swap), ArrowLink, SmoothScroll
  pages/        Home, Project (/projects/:slug), NotFound
  content/      site.ts, projects.ts
```

## Deploying

`npm run build` outputs a static site in `dist/`. It's a single-page app, so the host must rewrite unknown paths to `/index.html` for `/projects/*` URLs to load directly:

- **Vercel**: `vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- **Netlify**: `public/_redirects` → `/*  /index.html  200`
- **Cloudflare Pages**: SPA fallback is automatic when there's no `404.html`.

Before going live, also add a PNG/JPG social share image (`og:image` in `index.html`). Social platforms don't accept SVG.

## Deploying to GitHub Pages

The site is served straight from the `docs/` folder on `main`, with no GitHub Actions involved.

1. In the repo, go to **Settings → Pages**, set **Source** to **Deploy from a branch**, then **Branch: `main`**, **Folder: `/docs`** (one-time).
2. After any change, run `npm run build:docs`, then commit and push `main` (including `docs/`). Pages republishes within a minute or two.

The site is served from the custom domain `darilynlu.com` (`public/CNAME`), so the build uses the root base path. To serve from `https://<user>.github.io/<repo>/` instead, build with `BASE_PATH=/<repo>/` and remove `public/CNAME`.

Notes: the build copies `index.html` to `404.html` so deep links like `/projects/…` work on Pages, adds `.nojekyll` so Pages doesn't run Jekyll, and injects a strict Content-Security-Policy `<meta>` tag (Pages can't send headers). Reference files in `public/` through `asset()` from `src/lib/asset.ts` so paths respect the base. `docs/` is generated output, so don't edit it by hand.
