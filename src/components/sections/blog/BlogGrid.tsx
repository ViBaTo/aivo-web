'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowRight, Clock } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'
import { cn } from '@/lib/utils'

// Sample blog posts - replace with actual data from CMS/markdown
const SAMPLE_POSTS = [
  {
    slug: 'chatbots-vs-asistentes-ia-diferencias',
    title: 'Chatbots vs Asistentes de IA: ¿Cuál necesita tu negocio?',
    excerpt:
      'Descubre las diferencias clave entre chatbots tradicionales y asistentes de IA modernos, y cuál es la mejor opción para tu caso.',
    category: 'guides',
    readTime: 8,
    publishedAt: '2024-01-15',
    featured: true
  },
  {
    slug: 'automatizacion-procesos-pymes',
    title: 'Automatización de procesos para PYMEs: Guía de inicio',
    excerpt:
      'Aprende a identificar qué procesos automatizar primero y cómo empezar con presupuesto limitado.',
    category: 'guides',
    readTime: 12,
    publishedAt: '2024-01-10',
    featured: true
  },
  {
    slug: 'tendencias-ia-2024',
    title: 'Tendencias de IA para negocios en 2024',
    excerpt:
      'Las tecnologías de inteligencia artificial que definirán el año y cómo preparar tu empresa.',
    category: 'trends',
    readTime: 10,
    publishedAt: '2024-01-05',
    featured: false
  },
  {
    slug: 'caso-uso-ia-clinicas',
    title: 'IA en clínicas: 5 casos de uso que funcionan',
    excerpt:
      'Ejemplos reales de cómo clínicas y centros médicos están usando IA para mejorar la atención al paciente.',
    category: 'cases',
    readTime: 7,
    publishedAt: '2024-01-02',
    featured: false
  }
]

const CATEGORIES = ['all', 'cases', 'trends', 'guides', 'industries'] as const

export function BlogGrid() {
  const t = useTranslations('blog')
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filteredPosts =
    activeCategory === 'all'
      ? SAMPLE_POSTS
      : SAMPLE_POSTS.filter((p) => p.category === activeCategory)

  return (
    <section className='section-padding bg-white'>
      <div className='container-custom'>
        {/* Category filters */}
        <FadeIn>
          <div className='mb-12 flex flex-wrap items-center justify-center gap-3'>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-medium transition-all',
                  activeCategory === category
                    ? 'bg-midnight text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {t(`categories.${category}`)}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Posts grid */}
        <StaggerContainer className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {filteredPosts.map((post) => (
            <StaggerItem key={post.slug}>
              <Link href={`/blog/${post.slug}`} className='group block h-full'>
                <Card hover className='h-full overflow-hidden'>
                  {/* Image placeholder */}
                  <div className='relative h-48 bg-gradient-to-br from-midnight-light to-midnight'>
                    <Badge variant='accent' className='absolute left-4 top-4'>
                      {t(`categories.${post.category}`)}
                    </Badge>
                    {post.featured && (
                      <Badge
                        variant='outline'
                        className='absolute right-4 top-4 border-white/50 text-white'
                      >
                        {t('featured')}
                      </Badge>
                    )}
                  </div>

                  <CardContent className='p-6'>
                    <h3 className='font-display text-xl font-semibold text-black transition-colors group-hover:text-gray-600'>
                      {post.title}
                    </h3>

                    <p className='mt-3 text-sm text-gray-600'>{post.excerpt}</p>

                    <div className='mt-4 flex items-center justify-between'>
                      <div className='flex items-center gap-1 text-sm text-gray-500'>
                        <Clock className='h-4 w-4' />
                        {post.readTime} {t('readTime')}
                      </div>
                      <div className='flex items-center text-sm font-medium text-black transition-colors group-hover:text-gray-600'>
                        {t('readMore')}
                        <ArrowRight className='ml-1 h-4 w-4 transition-transform group-hover:translate-x-1' />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
