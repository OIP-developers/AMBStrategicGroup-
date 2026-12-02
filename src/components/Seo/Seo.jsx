import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getCanonicalUrl, getRouteMeta } from '../../seo/routeMeta'
import { buildStructuredData } from '../../seo/structuredData'

const STRUCTURED_DATA_ID = 'structured-data'

function setMetaTag(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function setCanonicalLink(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

function setStructuredData(data) {
  let script = document.getElementById(STRUCTURED_DATA_ID)
  if (!script) {
    script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = STRUCTURED_DATA_ID
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { path, title, description } = getRouteMeta(pathname)
    const url = getCanonicalUrl(path)

    document.title = title
    setMetaTag('name', 'description', description)
    setCanonicalLink(url)

    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:url', url)

    setMetaTag('name', 'twitter:title', title)
    setMetaTag('name', 'twitter:description', description)

    setStructuredData(buildStructuredData(pathname))
  }, [pathname])

  return null
}
