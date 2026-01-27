'use client'

import { useTranslations } from 'next-intl'
import { Lightbulb, Target, Handshake, Eye } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'

const VALUE_ICONS = {
  problem: Lightbulb,
  value: Target,
  success: Handshake,
  transparency: Eye
}

const VALUE_KEYS = ['problem', 'value', 'success', 'transparency'] as const

export function AboutValues() {
  const t = useTranslations('about.values')

  return (
    <section className='section-padding bg-gray-50'>
      <div className='container-custom'>
        <FadeIn className='text-center'>
          <h2 className='font-display text-3xl font-bold text-midnight sm:text-4xl'>
            {t('title')}
          </h2>
        </FadeIn>

        <StaggerContainer className='mt-12 grid gap-8 sm:grid-cols-2'>
          {VALUE_KEYS.map((key) => {
            const Icon = VALUE_ICONS[key]
            return (
              <StaggerItem key={key}>
                <Card hover className='h-full p-6'>
                  <CardContent className='p-0'>
                    <div className='flex items-start gap-4'>
                      <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10'>
                        <Icon className='h-6 w-6 text-accent' />
                      </div>
                      <div>
                        <h3 className='font-display text-lg font-bold text-midnight'>
                          {t(`${key}.title`)}
                        </h3>
                        <p className='mt-2 text-gray-600'>
                          {t(`${key}.description`)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
