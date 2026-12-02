import { readFile, writeFile } from 'node:fs/promises'
import { ROUTE_META, SITE_URL } from '../src/seo/routeMeta.js'

const appSource = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8')
const routerPaths = [...appSource.matchAll(/<Route\s+path="([^"]+)"/g)].map((match) => match[1])
const metaPaths = ROUTE_META.map((route) => route.path)

const missingMeta = routerPaths.filter((path) => !metaPaths.includes(path))
const unknownMeta = metaPaths.filter((path) => !routerPaths.includes(path))
if (missingMeta.length || unknownMeta.length) {
  throw new Error(
    `src/seo/routeMeta.js is out of sync with src/App.jsx. ` +
      `Missing metadata for: [${missingMeta.join(', ')}]. ` +
      `Metadata without a route: [${unknownMeta.join(', ')}].`,
  )
}

const urlEntries = metaPaths
  .map((path) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n  </url>`)
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`

await writeFile(new URL('../public/sitemap.xml', import.meta.url), sitemap)
console.log(`[sitemap] wrote ${metaPaths.length} URLs to public/sitemap.xml`)
