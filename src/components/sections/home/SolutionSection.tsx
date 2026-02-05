'use client'

import { useTranslations } from 'next-intl'
import { Fingerprint, Puzzle, Rocket } from 'lucide-react'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'

const PILLAR_ICONS = {
  custom: Fingerprint,
  integrated: Puzzle,
  scalable: Rocket
}

const PILLAR_KEYS = ['custom', 'integrated', 'scalable'] as const

export function SolutionSection() {
  const t = useTranslations('solution')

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

        {/* Three pillars */}
        <StaggerContainer className='mt-16 grid gap-8 md:grid-cols-3'>
          {PILLAR_KEYS.map((key, index) => {
            const Icon = PILLAR_ICONS[key]
            return (
              <StaggerItem key={key}>
                <div className='group relative text-center'>
                  {/* Connector line (hidden on last item) */}
                  {index < PILLAR_KEYS.length - 1 && (
                    <div className='absolute right-0 top-10 hidden h-0.5 w-full translate-x-1/2 bg-gradient-to-r from-black/20 to-transparent md:block' />
                  )}

                  {/* Icon */}
                  <div className='relative mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-black transition-all duration-300 group-hover:bg-white group-hover:shadow-medium group-hover:ring-1 group-hover:ring-black/10'>
                    <Icon className='h-10 w-10 text-white transition-colors group-hover:text-black' />
                  </div>

                  {/* Content */}
                  <h3 className='font-display text-xl font-bold text-black'>
                    {t(`pillars.${key}.title`)}
                  </h3>
                  <p className='mt-3 text-gray-600'>
                    {t(`pillars.${key}.description`)}
                  </p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
