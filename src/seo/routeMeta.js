export const SITE_URL = 'https://www.ambstrategicgroup.com'

export const DEFAULT_ROUTE_META = {
  path: '/',
  title: 'AMB Strategic Group',
  description:
    'AMB Strategic Group is a woman-owned consulting firm helping organizations fix broken processes, modernize operations, and implement AI where it actually creates impact.',
}

export const ROUTE_META = [
  {
    path: '/',
    title: 'AMB Strategic Group | Business Transformation & AI',
    description:
      'Woman-owned consulting firm helping organizations fix broken processes, modernize operations, and implement AI where it creates real impact.',
  },
  {
    path: '/about',
    title: 'About Us | AMB Strategic Group',
    description:
      'AMB Strategic Group was built to close the execution gap that holds organizations back. Meet our founder and see our model and track record.',
  },
  {
    path: '/business-transformation',
    title: 'Business Transformation Consulting | AMB Strategic Group',
    description:
      'Five disciplines to modernize operations, embed governance, and unlock AI’s practical value for financial services, public sector, and global organizations.',
  },
  {
    path: '/ai-automation',
    title: 'AI Automation Solutions | AMB Strategic Group',
    description:
      'Eight AI systems built for your business, designed to modernize operations and unlock the practical value of AI across your organization.',
  },
  {
    path: '/faqs',
    title: 'Frequently Asked Questions | AMB Strategic Group',
    description:
      'Answers to common questions about custom AI solutions, how AI automation helps your business, system integration, setup timelines, and ongoing support.',
  },
  {
    path: '/contact',
    title: 'Contact Us | AMB Strategic Group',
    description:
      'Book a strategy call with AMB Strategic Group to explore how AI and business transformation can work for you. Email info@ambstrategicgroup.com.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | AMB Strategic Group',
    description:
      'How AMB Strategic Group collects, uses, and protects your information, including SMS and email communications, AI services, data security, and your rights.',
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service | AMB Strategic Group',
    description:
      'Terms governing use of AMB Strategic Group services, covering service scope, client responsibilities, payments, and limitation of liability.',
  },
  {
    path: '/medicaldental',
    title: 'AI for Medical and Dental Practices | AMB Strategic Group',
    description:
      'AI phone, chat, and patient recall systems that answer every call, fill the schedule, and bring lapsed patients back. HIPAA-conscious and running 24/7.',
  },
  {
    path: '/med-spa',
    title: 'AI for Med Spas | AMB Strategic Group',
    description:
      'AI that answers every DM, form, and missed call at your med spa and books consultations in under 60 seconds. Live in 7 days and HIPAA-conscious.',
  },
  {
    path: '/law-accounting',
    title: 'AI Client Intake for Law & Accounting | AMB Strategic Group',
    description:
      'AI intake and client communication for law and accounting firms. Answer, qualify, and book consults 24/7, with confidentiality built in.',
  },
]

export function normalizePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}

export function getRouteMeta(pathname) {
  const path = normalizePath(pathname)
  return ROUTE_META.find((route) => route.path === path) ?? DEFAULT_ROUTE_META
}

export function getCanonicalUrl(path) {
  return `${SITE_URL}${path}`
}
