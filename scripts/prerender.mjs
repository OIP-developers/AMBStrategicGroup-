import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'
import { ROUTE_META, getCanonicalUrl } from '../src/seo/routeMeta.js'

const projectRoot = fileURLToPath(new URL('..', import.meta.url))
const distDir = path.join(projectRoot, 'dist')
const ssrOutDir = path.join(projectRoot, '.prerender')

const TITLE_PATTERN = /<title>[\s\S]*?<\/title>\s*/
const SEO_TAG_PATTERN =
  /<meta\s+(?:name|property)="(?:description|og:url|og:title|og:description|twitter:title|twitter:description)"[^>]*>\s*/g
const EMPTY_ROOT_PATTERN = /<div id="root">\s*<\/div>/

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function serializeStructuredData(data) {
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}

function buildHeadTags(route, structuredData) {
  const url = getCanonicalUrl(route.path)
  const title = escapeHtml(route.title)
  const description = escapeHtml(route.description)

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<script type="application/ld+json" id="structured-data">${serializeStructuredData(structuredData)}</script>`,
  ].join('\n    ')
}

function renderDocument(template, route, appMarkup, structuredData) {
  if (!TITLE_PATTERN.test(template) || !EMPTY_ROOT_PATTERN.test(template)) {
    throw new Error('dist/index.html does not match the expected Vite shell.')
  }

  return template
    .replace(TITLE_PATTERN, () => '')
    .replace(SEO_TAG_PATTERN, () => '')
    .replace('</head>', () => `    ${buildHeadTags(route, structuredData)}\n  </head>`)
    .replace(EMPTY_ROOT_PATTERN, () => `<div id="root">${appMarkup}</div>`)
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

await build({
  root: projectRoot,
  logLevel: 'warn',
  resolve: {
    alias: [
      {
        find: /^react-router-dom$/,
        replacement: path.join(projectRoot, 'node_modules/react-router-dom/dist/index.mjs'),
      },
    ],
  },
  ssr: { noExternal: ['react-router-dom', 'react-router'] },
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: ssrOutDir,
    emptyOutDir: true,
    rollupOptions: {
      output: { entryFileNames: 'entry-server.mjs', format: 'es' },
    },
  },
})

try {
  const { renderPage } = await import(pathToFileURL(path.join(ssrOutDir, 'entry-server.mjs')).href)

  for (const route of ROUTE_META) {
    const { html, structuredData } = renderPage(route.path)
    const pageHtml = renderDocument(template, route, html, structuredData)
    const outputPath = path.join(distDir, route.path, 'index.html')
    await mkdir(path.dirname(outputPath), { recursive: true })
    await writeFile(outputPath, pageHtml)
  }
} finally {
  await rm(ssrOutDir, { recursive: true, force: true })
}

console.log(`[prerender] wrote ${ROUTE_META.length} pages to dist/`)
