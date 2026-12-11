import type { Metadata } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

/**
 * Canonical + hreflang for one page. Every page must set its own canonical:
 * if it inherits the layout's, Google treats the page as a copy of the home.
 */
export function pageAlternates(locale: string, path = ''): Metadata['alternates'] {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      es: `/es${path}`,
      en: `/en${path}`,
      'x-default': `/es${path}`
    }
  }
}

/** Title, description, canonical, hreflang and Open Graph for one page. */
export function pageMeta(
  locale: string,
  path: string,
  meta: { title: string; description?: string }
): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    alternates: pageAlternates(locale, path),
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${SITE_CONFIG.url}/${locale}${path}`,
      siteName: SITE_CONFIG.brand,
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      type: 'website'
    }
  }
}
