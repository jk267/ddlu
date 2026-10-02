// GitHub Pages has no server-side routing: a deep link like /projects/foo would 404.
// Serving index.html as 404.html lets the client router handle those paths.
import { copyFileSync } from 'node:fs'

const outDir = process.argv[2] ?? 'dist'
copyFileSync(`${outDir}/index.html`, `${outDir}/404.html`)
