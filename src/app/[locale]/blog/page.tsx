import { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { BlogHero } from '@/components/sections/blog/BlogHero'
import { BlogGrid } from '@/components/sections/blog/BlogGrid'
import { NewsletterSection } from '@/components/sections/blog/NewsletterSection'

interface BlogPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params

  return {
    // Hidden until there are real posts
    robots: { index: false, follow: true },
    title: 'Blog',
    description:
      locale === 'es'
        ? 'Ideas e insights sobre inteligencia artificial aplicada a negocios. Casos de uso, tendencias y guías prácticas.'
        : 'Ideas and insights about AI applied to business. Use cases, trends and practical guides.'
  }
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <BlogHero />
      <BlogGrid />
      <NewsletterSection />
    </>
  )
}
