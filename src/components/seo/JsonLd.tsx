import { SITE_CONFIG } from '@/lib/constants'

interface OrganizationJsonLdProps {
  locale?: string
}

export function OrganizationJsonLd({ locale = 'es' }: OrganizationJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    description:
      locale === 'es'
        ? 'AIVO es la rama bespoke de VIBATO. Proyectos de IA a medida para empresas que quieren liderar su sector.'
        : 'AIVO is VIBATO\'s bespoke arm. Custom AI projects for companies that want to lead their industry.',
    sameAs: [SITE_CONFIG.social.linkedin].filter(Boolean),
    contactPoint: {
      '@type': 'ContactPoint',
      email: SITE_CONFIG.contact.email,
      contactType: 'customer service',
      availableLanguage: ['Spanish', 'English']
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.location.address,
      postalCode: SITE_CONFIG.location.postalCode,
      addressLocality: SITE_CONFIG.location.city,
      addressCountry: 'ES'
    }
  }

  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

interface LocalBusinessJsonLdProps {
  locale?: string
}

export function LocalBusinessJsonLd({
  locale = 'es'
}: LocalBusinessJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_CONFIG.url}/#business`,
    name: SITE_CONFIG.name,
    description:
      locale === 'es'
        ? 'AIVO, la rama bespoke de VIBATO. Proyectos de Inteligencia Artificial a medida.'
        : 'AIVO, VIBATO\'s bespoke arm. Custom Artificial Intelligence projects.',
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.location.address,
      postalCode: SITE_CONFIG.location.postalCode,
      addressLocality: SITE_CONFIG.location.city,
      addressCountry: 'ES'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 39.4699,
      longitude: -0.3763
    },
    priceRange: '€€€',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00'
    }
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
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url
    },
    areaServed: {
      '@type': 'Country',
      name: 'Spain'
    },
    serviceType: 'AI Consulting'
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
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url
    },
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
