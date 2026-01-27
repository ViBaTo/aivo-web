'use client'

import { useTranslations } from 'next-intl'
import { Clock, Database, TrendingUp, HelpCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'

const PROBLEM_ICONS = {
  repetitive: Clock,
  data: Database,
  competition: TrendingUp,
  gap: HelpCircle
}

const PROBLEM_KEYS = ['repetitive', 'data', 'competition', 'gap'] as const

export function ProblemSection() {
  const t = useTranslations('problem')

  return (
    <section className='section-padding bg-white'>
      <div className='container-custom'>
        {/* Section header */}
        <FadeIn>
          <h2 className='text-center font-display text-3xl font-bold text-midnight sm:text-4xl md:text-5xl'>
            {t('title')}
          </h2>
        </FadeIn>

        {/* Problem cards */}
        <StaggerContainer className='mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {PROBLEM_KEYS.map((key) => {
            const Icon = PROBLEM_ICONS[key]
            return (
              <StaggerItem key={key}>
                <Card variant='gradient' hover className='h-full p-6'>
                  <CardContent className='p-0'>
                    <div className='mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20'>
                      <Icon className='h-6 w-6 text-accent' />
                    </div>
                    <h3 className='font-display text-lg font-semibold text-white'>
                      {t(`items.${key}.title`)}
                    </h3>
                    <p className='mt-2 text-sm text-gray-300'>
                      {t(`items.${key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* Transition text */}
        <FadeIn delay={0.4}>
          <p className='mt-16 text-center font-display text-2xl font-semibold text-accent sm:text-3xl'>
            {t('transition')}
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
