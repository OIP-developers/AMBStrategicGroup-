import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { buildStructuredData } from './seo/structuredData'

export function renderPage(url) {
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )

  return { html, structuredData: buildStructuredData(url) }
}
