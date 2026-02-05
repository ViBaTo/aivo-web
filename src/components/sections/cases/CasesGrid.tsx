'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { INDUSTRIES } from '@/lib/constants'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'
import { cn } from '@/lib/utils'

// Sample cases data - replace with actual data from CMS/markdown
const SAMPLE_CASES = [
  {
    slug: 'clinica-estetica-premium',
    title: 'Clínica Estética Premium',
    industry: 'healthcare',
    metric: '-70%',
    metricLabel: 'tiempo de gestión',
    excerpt:
      'Automatización completa del proceso de citas y seguimiento de pacientes con chatbot inteligente.',
    featured: true
  },
  {
    slug: 'fabricante-componentes',
    title: 'Fabricante de Componentes',
    industry: 'industrial',
    metric: '+40%',
    metricLabel: 'eficiencia operativa',
    excerpt:
      'Sistema de mantenimiento predictivo que redujo paradas no planificadas en planta.',
    featured: true
  },
  {
    slug: 'ecommerce-moda',
    title: 'E-commerce de Moda',
    industry: 'retail',
    metric: '+85%',
    metricLabel: 'conversión en chat',
    excerpt:
      'Chatbot de ventas inteligente con recomendaciones personalizadas basadas en comportamiento.',
    featured: true
  },
  {
    slug: 'despacho-abogados',
    title: 'Despacho de Abogados',
    industry: 'services',
    metric: '-60%',
    metricLabel: 'tiempo documentación',
    excerpt:
      'Automatización de generación de documentos legales y contratos personalizados.',
    featured: false
  },
  {
    slug: 'inmobiliaria-costa',
    title: 'Inmobiliaria Costa',
    industry: 'realestate',
    metric: '+120%',
    metricLabel: 'leads cualificados',
    excerpt:
      'Bot de cualificación de leads que filtra y prioriza prospectos automáticamente.',
    featured: false
  },
  {
    slug: 'hotel-boutique',
    title: 'Hotel Boutique',
    industry: 'hospitality',
    metric: '+35%',
    metricLabel: 'reservas directas',
    excerpt:
      'Asistente de reservas multiidioma que convierte consultas en bookings 24/7.',
    featured: false
  }
]

export function CasesGrid() {
  const t = useTranslations()
  const [activeFilter, setActiveFilter] = useState<string>('all')

  const filteredCases =
    activeFilter === 'all'
      ? SAMPLE_CASES
      : SAMPLE_CASES.filter((c) => c.industry === activeFilter)

  return (
    <section className='section-padding bg-white'>
      <div className='container-custom'>
        {/* Filters */}
        <FadeIn>
          <div className='mb-12 flex flex-wrap items-center justify-center gap-3'>
            <button
              onClick={() => setActiveFilter('all')}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-medium transition-all',
                activeFilter === 'all'
                  ? 'bg-midnight text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              )}
            >
              {t('cases.filters.all')}
            </button>
            {INDUSTRIES.map((industry) => (
              <button
                key={industry.id}
                onClick={() => setActiveFilter(industry.id)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-medium transition-all',
                  activeFilter === industry.id
                    ? 'bg-midnight text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {t(`industries.${industry.id}.name`)}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Cases grid */}
        <StaggerContainer className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {filteredCases.map((caseItem) => (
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
                    <Badge variant='accent' className='absolute left-4 top-4'>
                      {t(`industries.${caseItem.industry}.name`)}
                    </Badge>
                    {caseItem.featured && (
                      <Badge
                        variant='outline'
                        className='absolute right-4 top-4 border-white/50 text-white'
                      >
                        {t('cases.featured')}
                      </Badge>
                    )}
                  </div>

                  <CardContent className='p-6'>
                    <h3 className='font-display text-xl font-semibold text-black transition-colors group-hover:text-gray-600'>
                      {caseItem.title}
                    </h3>

                    {/* Metric highlight */}
                    <div className='mt-3 flex items-baseline gap-2'>
                      <span className='font-display text-3xl font-bold text-black'>
                        {caseItem.metric}
                      </span>
                      <span className='text-sm text-gray-500'>
                        {caseItem.metricLabel}
                      </span>
                    </div>

                    <p className='mt-3 text-sm text-gray-600'>
                      {caseItem.excerpt}
                    </p>

                    <div className='mt-4 flex items-center text-sm font-medium text-black transition-colors group-hover:text-gray-600'>
                      {t('cases.viewCase')}
                      <ArrowRight className='ml-1 h-4 w-4 transition-transform group-hover:translate-x-1' />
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
