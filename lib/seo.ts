import type { Metadata } from 'next'
import {
  AFFORDABLE_HOUSING_PILLARS,
  CORE_SERVICES,
  DMV_MARKETS,
  SITE_EMAIL,
} from '@/lib/site-data'

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://yabgroupllc.com'

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '')
export const SITE_NAME = 'YAB Group'
export const SITE_LEGAL_NAME = 'YAB Group Real Estate & Property Management'
export const SITE_TAGLINE = 'Real Estate & Property Management in the DMV Area'
export const SITE_DESCRIPTION =
  'YAB Group provides real estate representation for first-time homebuyers, sellers, and investors, alongside specialized affordable housing, LIHTC, and HUD property management for multifamily and single-family portfolios in the DMV Area.'

export const DEFAULT_OG_IMAGE = '/images/IMG_4538.JPG'
export const DEFAULT_OG_IMAGE_ALT =
  'Contemporary residential townhomes in the DMV Area managed and represented by YAB Group'

export const SITE_KEYWORDS = [
  'YAB Group',
  'DMV property management',
  'DMV real estate brokerage',
  'LIHTC property management',
  'HUD property management',
  'affordable housing management Washington DC',
  'affordable housing management Maryland',
  'affordable housing management Northern Virginia',
  'NSPIRE inspection readiness',
  'Section 8 property management DMV',
  'multifamily property management DMV',
  'single-family property management DMV',
  'first-time homebuyer agent DMV',
  'Washington DC real estate agent',
  'Maryland real estate brokerage',
  'Northern Virginia real estate brokerage',
  'real estate investment advisory DMV',
]

export function absoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized === '/' ? SITE_URL : `${SITE_URL}${normalized}`
}

interface PageMetadataOptions {
  title: string
  description: string
  path: string
  keywords?: string[]
  ogImage?: string
  ogImageAlt?: string
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = DEFAULT_OG_IMAGE_ALT,
}: PageMetadataOptions): Metadata {
  const fullTitle =
    path === '/' ? `${SITE_NAME} | ${SITE_TAGLINE}` : `${title} — ${SITE_NAME}`

  return {
    title: path === '/' ? { absolute: fullTitle } : title,
    description,
    keywords: keywords ? [...keywords, ...SITE_KEYWORDS] : SITE_KEYWORDS,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
  }
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'Organization'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: SITE_URL,
    email: SITE_EMAIL,
    logo: absoluteUrl('/5A3E8153-AE1F-4C62-92AC-EA0B8F8AC67B.PNG'),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description: SITE_DESCRIPTION,
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Washington, D.C.' },
      { '@type': 'State', name: 'Maryland' },
      { '@type': 'State', name: 'Virginia' },
      ...DMV_MARKETS.map((market) => ({
        '@type': 'AdministrativeArea',
        name: `${market.city}, ${market.region}`,
      })),
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: SITE_EMAIL,
        areaServed: ['US-DC', 'US-MD', 'US-VA'],
        availableLanguage: ['English'],
      },
    ],
    knowsAbout: [
      'Low-Income Housing Tax Credit (LIHTC) Compliance',
      'HUD-Assisted Housing Management',
      'Project-Based Section 8 (PBRA)',
      'Housing Choice Voucher (HCV) Program',
      'HUD NSPIRE Inspection Readiness',
      'Multifamily Property Management',
      'Single-Family Property Management',
      'First-Time Homebuyer Representation',
      'Residential & Commercial Real Estate Brokerage',
      'Real Estate Investment Advisory',
    ],
  }
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en-US',
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function getBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function getServicesJsonLd() {
  const allServices = [
    ...AFFORDABLE_HOUSING_PILLARS.map((item) => ({
      name: item.title,
      description: item.description,
      serviceType: 'Affordable Housing Property Management',
    })),
    ...CORE_SERVICES.map((item) => ({
      name: item.title,
      description: item.description,
      serviceType: 'Real Estate & Property Management',
    })),
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services#service`,
    name: 'Real Estate Brokerage & Affordable Housing Property Management',
    description:
      'Specialized LIHTC and HUD property management for multifamily and single-family portfolios, plus residential and commercial real estate brokerage across Washington, D.C., Maryland, and Virginia.',
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Washington, D.C.' },
      { '@type': 'State', name: 'Maryland' },
      { '@type': 'State', name: 'Virginia' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'YAB Group Real Estate & Property Management Services',
      itemListElement: allServices.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          serviceType: service.serviceType,
        },
      })),
    },
  }
}

export function getAboutPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/about#webpage`,
    url: absoluteUrl('/about'),
    name: `About ${SITE_NAME}`,
    description:
      'Learn about YAB Group — DMV real estate brokerage for first-time homebuyers, sellers, and investors, and specialized LIHTC, HUD, multifamily, and single-family property management.',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  }
}

export function getPortfolioPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/portfolio#webpage`,
    url: absoluteUrl('/portfolio'),
    name: `Portfolio — ${SITE_NAME}`,
    description:
      'Representative LIHTC and HUD affordable housing, multifamily, single-family homebuyer, and commercial real estate assets served by YAB Group across the DMV Area.',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  }
}

export function getContactPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact#webpage`,
    url: absoluteUrl('/contact'),
    name: `Contact ${SITE_NAME}`,
    description:
      'Contact YAB Group for LIHTC or HUD property management proposals, first-time homebuyer consultations, or real estate advisory across Washington, D.C., Maryland, and Northern Virginia.',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  }
}
