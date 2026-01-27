'use client'

import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'

// Sample cases - replace with actual data from CMS
const FEATURED_CASES = [
  {
    slug: 'clinica-estetica-premium',
    title: 'Clínica Estética Premium',
    industry: 'healthcare',
    industryLabel: 'Salud',
    metric: '-70%',
    metricLabel: 'tiempo de gestión',
    excerpt:
      'Automatización completa del proceso de citas y seguimiento de pacientes.'
  },
  {
    slug: 'fabricante-industrial',
    title: 'Fabricante Industrial',
    industry: 'industrial',
    industryLabel: 'Industrial',
    metric: '+40%',
    metricLabel: 'eficiencia operativa',
    excerpt:
      'Sistema de mantenimiento predictivo que redujo paradas no planificadas.'
  },
  {
    slug: 'ecommerce-moda',
    title: 'E-commerce de Moda',
    industry: 'retail',
    industryLabel: 'Retail',
    metric: '+85%',
    metricLabel: 'conversión en chat',
    excerpt: 'Chatbot de ventas inteligente con recomendaciones personalizadas.'
  }
]

export function CasesPreview() {
  const t = useTranslations('cases')

  return (
    <section className='section-padding bg-gray-50'>
      <div className='container-custom'>
        {/* Section header */}
        <FadeIn className='text-center'>
          <h2 className='font-display text-3xl font-bold text-midnight sm:text-4xl md:text-5xl'>
            {t('title')}
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-lg text-gray-600'>
            {t('subtitle')}
          </p>
        </FadeIn>

        {/* Cases grid */}
        <StaggerContainer className='mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {FEATURED_CASES.map((caseItem) => (
            <StaggerItem key={caseItem.slug}>
              <Link
                href={`/casos/${caseItem.slug}`}
                className='group block h-full'
              >
                <Card hover className='h-full overflow-hidden'>
                  {/* Image placeholder */}
                  <div className='relative h-48 bg-gradient-to-br from-midnight to-midnight-light'>
                    <div className='absolute inset-0 flex items-center justify-center'>
                      <span className='font-display text-6xl font-bold text-accent/20'>
                        {caseItem.metric}
                      </span>
                    </div>
                    <Badge variant='accent' className='absolute top-4 left-4'>
                      {caseItem.industryLabel}
                    </Badge>
                  </div>

                  <CardContent className='p-6'>
                    <h3 className='font-display text-xl font-semibold text-midnight group-hover:text-accent transition-colors'>
                      {caseItem.title}
                    </h3>

                    {/* Metric highlight */}
                    <div className='mt-3 flex items-baseline gap-2'>
                      <span className='font-display text-3xl font-bold text-accent'>
                        {caseItem.metric}
                      </span>
                      <span className='text-sm text-gray-500'>
                        {caseItem.metricLabel}
                      </span>
                    </div>

                    <p className='mt-3 text-sm text-gray-600'>
                      {caseItem.excerpt}
                    </p>

                    <div className='mt-4 flex items-center text-sm font-medium text-midnight group-hover:text-accent transition-colors'>
                      {t('viewCase')}
                      <ArrowRight className='ml-1 h-4 w-4 transition-transform group-hover:translate-x-1' />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* View all CTA */}
        <FadeIn delay={0.3}>
          <div className='mt-12 text-center'>
            <Button variant='outline' asChild>
              <Link href='/casos'>
                Ver todos los casos
                <ArrowRight className='ml-2 h-4 w-4' />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
