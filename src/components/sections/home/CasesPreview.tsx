'use client'

import { useTranslations } from 'next-intl'
import { ArrowRight, Factory, Ruler, Truck } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'

const CAPABILITIES = [
  {
    key: 'industrial',
    icon: Factory,
    gradient: 'from-indigo-600 to-indigo-900'
  },
  {
    key: 'architecture',
    icon: Ruler,
    gradient: 'from-amber-600 to-amber-900'
  },
  {
    key: 'logistics',
    icon: Truck,
    gradient: 'from-teal-600 to-teal-900'
  }
] as const

export function CasesPreview() {
  const t = useTranslations('cases')

  return (
    <section className='section-padding bg-gray-50'>
      <div className='container-custom'>
        {/* Section header */}
        <FadeIn className='text-center'>
          <h2 className='font-display text-3xl font-bold text-black sm:text-4xl md:text-5xl'>
            {t('title')}
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-lg text-gray-600'>
            {t('subtitle')}
          </p>
        </FadeIn>

        {/* Capabilities grid */}
        <StaggerContainer className='mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {CAPABILITIES.map((cap) => (
            <StaggerItem key={cap.key}>
              <Card hover className='h-full overflow-hidden'>
                {/* Icon header */}
                <div
                  className={`relative flex h-48 items-center justify-center bg-linear-to-br ${cap.gradient}`}
                >
                  <cap.icon className='h-16 w-16 text-white/20' strokeWidth={1.5} />
                  <Badge variant='accent' className='absolute top-4 left-4'>
                    {t(`capabilities.${cap.key}.industry`)}
                  </Badge>
                </div>

                <CardContent className='p-6'>
                  <h3 className='font-display text-xl font-semibold text-black'>
                    {t(`capabilities.${cap.key}.title`)}
                  </h3>

                  <p className='mt-3 text-sm text-gray-600'>
                    {t(`capabilities.${cap.key}.description`)}
                  </p>

                  <Link
                    href='/contacto'
                    className='mt-4 flex items-center text-sm font-medium text-black transition-colors hover:text-gray-600'
                  >
                    {t('talkAboutYourProject')}
                    <ArrowRight className='ml-1 h-4 w-4 transition-transform group-hover:translate-x-1' />
                  </Link>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* View all CTA */}
        <FadeIn delay={0.3}>
          <div className='mt-12 text-center'>
            <Button variant='outline' asChild>
              <Link href='/contacto'>
                {t('talkToUs')}
                <ArrowRight className='ml-2 h-4 w-4' />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
