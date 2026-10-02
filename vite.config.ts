import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Static hosts like GitHub Pages can't send security headers, so the production
// build ships a strict Content-Security-Policy and referrer policy as <meta> tags.
// (Not applied in dev, where Vite's HMR needs inline scripts and websockets.)
const securityMeta: Plugin = {
  name: 'security-meta',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: {
        'http-equiv': 'Content-Security-Policy',
        content:
          "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'",
      },
      injectTo: 'head-prepend',
    },
    { tag: 'meta', attrs: { name: 'referrer', content: 'strict-origin-when-cross-origin' }, injectTo: 'head' },
  ],
}

// https://vite.dev/config/
// BASE_PATH is set by the GitHub Pages workflow (e.g. `/ddlu/`); locally it's `/`.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss(), securityMeta],
})
