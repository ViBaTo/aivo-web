import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

const locales = ['es', 'en'] as const

// Bump when a page's content really changes
const UPDATED = new Date('2026-12-11')

const PAGES = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/soluciones', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/casos', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/casos/omio-atelier', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/automatizar-presupuestos-con-ia', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/proceso', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/nosotros', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/contacto', priority: 0.8, changeFrequency: 'yearly' as const },
  { path: '/privacidad', priority: 0.2, changeFrequency: 'yearly' as const },
  { path: '/legal', priority: 0.2, changeFrequency: 'yearly' as const },
  { path: '/cookies', priority: 0.2, changeFrequency: 'yearly' as const }
]

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url
  return PAGES.flatMap((page) =>
    locales.map((locale) => ({
      url: `${base}/${locale}${page.path}`,
      lastModified: UPDATED,
      changeFrequency: page.changeFrequency,
      priority: locale === 'es' ? page.priority : Math.round(page.priority * 0.8 * 10) / 10,
      alternates: {
        languages: {
          es: `${base}/es${page.path}`,
          en: `${base}/en${page.path}`,
          'x-default': `${base}/es${page.path}`
        }
      }
    }))
  )
}
