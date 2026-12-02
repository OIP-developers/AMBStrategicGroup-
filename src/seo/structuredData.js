import { SITE_URL, getCanonicalUrl, getRouteMeta } from './routeMeta'
import logoImage from '../imagesfolder/ambheaderlogo.png'
import { defaultFaqs } from '../components/FAQs/FAQs'
import { faqs as medDentalFaqs } from '../components/MedDentalFAQ/MedDentalFAQ'
import { faqs as medSpaFaqs } from '../components/MedSpaFAQ/MedSpaFAQ'
import { FAQS as lawAccountingFaqs } from '../pages/LawAccounting/components/Faq'
import { solutions as aiSolutions } from '../components/AISolutions/AISolutions'
import { cards as whatWeDoCards } from '../components/WhatWeDo/WhatWeDo'
import { packages as medDentalPackages } from '../components/MedDentalPackages/MedDentalPackages'
import { packages as medSpaPackages } from '../components/MedSpaPackages/MedSpaPackages'
import { PRICING as lawAccountingPricing } from '../pages/LawAccounting/components/Pricing'

const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`
const FOUNDER_ID = `${SITE_URL}/#founder`

const CONTACT_EMAIL = 'info@ambstrategicgroup.com'
const CONTACT_TELEPHONE = '+1-971-424-7685'
const SOCIAL_PROFILES = [
  'https://www.facebook.com/profile.php?id=61595962223387',
  'https://www.instagram.com/amb_strategicgroup/',
]
const FOUNDER_PROFILE = 'https://www.linkedin.com/in/azra-rehan-96103212'

const BREADCRUMB_LABELS = {
  '/': 'Home',
  '/about': 'About',
  '/business-transformation': 'Business Transformation',
  '/ai-automation': 'AI & Automation',
  '/faqs': 'FAQs',
  '/contact': 'Contact Us',
  '/privacy-policy': 'Privacy Policy',
  '/terms-of-service': 'Terms of Service',
  '/medicaldental': 'Medical Dental',
  '/med-spa': 'Med Spa',
  '/law-accounting': 'Law & Accounting',
}

const FAQ_ITEMS_BY_PATH = {
  '/faqs': defaultFaqs,
  '/medicaldental': medDentalFaqs,
  '/med-spa': medSpaFaqs,
  '/law-accounting': lawAccountingFaqs.map(({ q, a }) => ({ question: q, answer: a })),
}

function packageService(title, timeline, features) {
  return {
    name: `${title} package`,
    description: `${timeline}. Includes: ${features.join('; ')}.`,
  }
}

const SERVICES_BY_PATH = {
  '/business-transformation': whatWeDoCards.map((card) => ({ name: card.label })),
  '/ai-automation': aiSolutions.map((solution) => ({
    name: solution.title,
    description: solution.desc,
  })),
  '/medicaldental': medDentalPackages.map((pkg) => packageService(pkg.title, pkg.timeline, pkg.features)),
  '/med-spa': medSpaPackages.map((pkg) => packageService(pkg.title, pkg.timeline, pkg.features)),
  '/law-accounting': lawAccountingPricing.map((tier) =>
    packageService(tier.title, `Timeline: ${tier.timeline}`, tier.features),
  ),
}

function normalizeText(text) {
  return text.replace(/\s*\n\s*/g, ' ').trim()
}

function slugify(text) {
  return text
    .toLowerCase()
    .replaceAll('&', ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function organizationNode() {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORGANIZATION_ID,
    name: 'AMB Strategic Group',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}${logoImage}` },
    email: CONTACT_EMAIL,
    telephone: CONTACT_TELEPHONE,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Teaneck',
      addressRegion: 'NJ',
      addressCountry: 'US',
    },
    sameAs: SOCIAL_PROFILES,
    founder: { '@id': FOUNDER_ID },
  }
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'AMB Strategic Group',
    url: SITE_URL,
    publisher: { '@id': ORGANIZATION_ID },
  }
}

function founderNode() {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Azra Rehan',
    jobTitle: 'Founder & CEO',
    description:
      'Founder & CEO of AMB Strategic Group, with over 15 years of experience leading enterprise transformation initiatives across financial services, public sector, and global nonprofit organizations.',
    worksFor: { '@id': ORGANIZATION_ID },
    knowsAbout: [
      'Enterprise transformation',
      'Program delivery',
      'Governance',
      'Operational excellence',
    ],
    alumniOf: ['NYU Wagner', 'Staffordshire University'],
    sameAs: [FOUNDER_PROFILE],
  }
}

function webPageNode(url, path, title, description) {
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    breadcrumb: { '@id': `${url}#breadcrumb` },
  }
}

function breadcrumbNode(url, path, title) {
  const trail = [{ name: BREADCRUMB_LABELS['/'], path: '/' }]
  if (path !== '/') {
    trail.push({ name: BREADCRUMB_LABELS[path] ?? title, path })
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  }
}

function faqPageNode(url, items) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: normalizeText(item.answer) },
    })),
  }
}

function serviceNode(url, service) {
  return {
    '@type': 'Service',
    '@id': `${url}#service-${slugify(service.name)}`,
    name: service.name,
    ...(service.description ? { description: service.description } : {}),
    provider: { '@id': ORGANIZATION_ID },
  }
}

export function buildStructuredData(pathname) {
  const { path, title, description } = getRouteMeta(pathname)
  const url = getCanonicalUrl(path)

  const graph = [
    organizationNode(),
    websiteNode(),
    founderNode(),
    webPageNode(url, path, title, description),
    breadcrumbNode(url, path, title),
  ]

  const faqItems = FAQ_ITEMS_BY_PATH[path]
  if (faqItems) {
    graph.push(faqPageNode(url, faqItems))
  }

  for (const service of SERVICES_BY_PATH[path] ?? []) {
    graph.push(serviceNode(url, service))
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}
