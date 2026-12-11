import { SITE_CONFIG } from '@/lib/constants'

/**
 * One graph for the whole site: who we are, where, what we do and for whom.
 * Search engines and AI assistants use it to tie "AIVO", "VIBATO" and
 * vibato.ai to the same company. Only confirmed facts go here.
 */
export function SiteJsonLd({ locale = 'es' }: { locale?: string }) {
  const es = locale === 'es'
  const url = SITE_CONFIG.url
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${url}/#org`,
        name: SITE_CONFIG.brand,
        alternateName: ['AIVO', 'VIBATO', 'Vibato AI'],
        legalName: SITE_CONFIG.legal.company,
        url,
        logo: `${url}/logos/logo.svg`,
        image: `${url}/${locale}/opengraph-image`,
        email: SITE_CONFIG.contact.email,
        description: es
          ? 'AIVO by VIBATO es una empresa de Valencia que desarrolla inteligencia artificial y automatización a medida para empresas fabricantes: presupuestos y ofertas, comunicación con proveedores, gestión comercial de leads y datos de planta, integrado con el ERP, el CAD y las hojas de cálculo que ya usan.'
          : 'AIVO by VIBATO is a Valencia (Spain) company that builds made-to-measure AI and automation for manufacturers: quotes and offers, supplier communication, sales lead follow-up and plant data, integrated with the ERP, CAD and spreadsheets they already use.',
        slogan: SITE_CONFIG.tagline,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_CONFIG.location.address,
          postalCode: SITE_CONFIG.location.postalCode,
          addressLocality: SITE_CONFIG.location.city,
          addressRegion: 'Comunidad Valenciana',
          addressCountry: 'ES'
        },
        geo: { '@type': 'GeoCoordinates', latitude: 39.4699, longitude: -0.3763 },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Comunidad Valenciana' },
          { '@type': 'Country', name: 'España' }
        ],
        knowsAbout: [
          'Inteligencia artificial a medida',
          'Automatización de procesos con IA',
          'IA para empresas fabricantes',
          'Automatización de presupuestos y ofertas',
          'Automatización de la gestión comercial y de leads',
          'Integración de IA con ERP',
          'Mobiliario e iluminación contract'
        ],
        sameAs: [SITE_CONFIG.social.linkedin].filter(Boolean),
        contactPoint: {
          '@type': 'ContactPoint',
          email: SITE_CONFIG.contact.email,
          contactType: 'sales',
          areaServed: 'ES',
          availableLanguage: ['Spanish', 'English']
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: es ? 'Servicios de IA para fabricantes' : 'AI services for manufacturers',
          itemListElement: (es
            ? [
                'Automatización de presupuestos y ofertas con IA',
                'Automatización de la comunicación con proveedores',
                'Gestión comercial y seguimiento de leads con IA',
                'Asistentes de IA para oficina técnica y planta'
              ]
            : [
                'AI automation of quotes and offers',
                'Supplier communication automation',
                'AI sales and lead follow-up',
                'AI assistants for the technical office and the plant'
              ]
          ).map((name) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, provider: { '@id': `${url}/#org` } }
          }))
        }
      },
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        url,
        name: SITE_CONFIG.brand,
        inLanguage: es ? 'es-ES' : 'en',
        publisher: { '@id': `${url}/#org` }
      }
    ]
  }

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

interface ServiceJsonLdProps {
  name: string
  description: string
  locale?: string
}

export function ServiceJsonLd({
  name,
  description,
  locale = 'es'
}: ServiceJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: { '@id': `${SITE_CONFIG.url}/#org` },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Comunidad Valenciana' },
      { '@type': 'Country', name: 'España' }
    ],
    serviceType: locale === 'es' ? 'Inteligencia artificial y automatización a medida' : 'Made-to-measure AI and automation'
  }

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

interface ArticleJsonLdProps {
  title: string
  description: string
  publishedAt: string
  author?: string
  image?: string
  url: string
}

export function ArticleJsonLd({
  title,
  description,
  publishedAt,
  author = 'AIVO Team',
  image,
  url
}: ArticleJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    author: {
      '@type': 'Person',
      name: author
    },
    publisher: { '@id': `${SITE_CONFIG.url}/#org` },
    datePublished: publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    },
    ...(image && { image })
  }

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

interface FAQJsonLdProps {
  questions: Array<{ question: string; answer: string }>
}

export function FAQJsonLd({ questions }: FAQJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer
      }
    }))
  }

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export function BreadcrumbJsonLd({ items }: { items: Array<{ name: string; url: string }> }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url
    }))
  }

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
