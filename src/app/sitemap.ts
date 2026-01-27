import { MetadataRoute } from 'next'
import { INDUSTRIES } from '@/lib/constants'
import { SITE_CONFIG } from '@/lib/constants'

// Sample case slugs - replace with actual data from CMS
const CASE_SLUGS = [
  'clinica-estetica-premium',
  'fabricante-componentes',
  'ecommerce-moda',
  'despacho-abogados',
  'inmobiliaria-costa',
  'hotel-boutique'
]

// Sample blog slugs - replace with actual data from CMS
const BLOG_SLUGS = [
  'chatbots-vs-asistentes-ia-diferencias',
  'automatizacion-procesos-pymes',
  'tendencias-ia-2024',
  'caso-uso-ia-clinicas'
]

const locales = ['es', 'en']

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url
  const now = new Date()

  const routes: MetadataRoute.Sitemap = []

  // Static pages
  const staticPages = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/soluciones', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/casos', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/proceso', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/nosotros', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/contacto', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/privacidad', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/legal', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' as const }
  ]

  // Add static pages for each locale
  for (const page of staticPages) {
    for (const locale of locales) {
      routes.push({
        url: `${baseUrl}/${locale}${page.path}`,
        lastModified: now,
        changeFrequency: page.changeFrequency,
        priority: page.priority
      })
    }
  }

  // Add industry pages
  for (const industry of INDUSTRIES) {
    for (const locale of locales) {
      routes.push({
        url: `${baseUrl}/${locale}/industrias/${industry.slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8
      })
    }
  }

  // Add case study pages
  for (const slug of CASE_SLUGS) {
    for (const locale of locales) {
      routes.push({
        url: `${baseUrl}/${locale}/casos/${slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.7
      })
    }
  }

  // Add blog posts
  for (const slug of BLOG_SLUGS) {
    for (const locale of locales) {
      routes.push({
        url: `${baseUrl}/${locale}/blog/${slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.6
      })
    }
  }

  return routes
}
