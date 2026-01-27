'use client'

import { useTranslations } from 'next-intl'
import { Search, PenTool, Code, Rocket } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { Button } from '@/components/ui/Button'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'
import { ArrowRight } from 'lucide-react'

const PROCESS_STEPS = [
  { key: 'discovery', icon: Search },
  { key: 'design', icon: PenTool },
  { key: 'development', icon: Code },
  { key: 'launch', icon: Rocket }
] as const

export function ProcessPreview() {
  const t = useTranslations('process')

  return (
    <section className='section-padding bg-white'>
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

        {/* Process timeline */}
        <div className='relative mt-16'>
          {/* Connector line */}
          <div className='absolute top-10 left-0 right-0 hidden h-0.5 bg-gray-200 lg:block' />

          <StaggerContainer className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon

              return (
                <StaggerItem key={step.key}>
                  <div className='relative text-center'>
                    {/* Step number */}
                    <div className='relative mx-auto mb-4 flex h-20 w-20 items-center justify-center'>
                      <div className='absolute inset-0 rounded-full bg-accent/10' />
                      <div className='relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md'>
                        <Icon className='h-8 w-8 text-midnight' />
                      </div>
                      {/* Step number badge */}
                      <div className='absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-midnight-deeper'>
                        {index + 1}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className='font-display text-lg font-bold text-midnight'>
                      {t(`steps.${step.key}.title`)}
                    </h3>
                    <p className='mt-1 text-sm font-medium text-accent'>
                      {t(`steps.${step.key}.week`)}
                    </p>
                    <p className='mt-2 text-sm text-gray-600'>
                      {t(`steps.${step.key}.description`)}
                    </p>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>

        {/* CTA */}
        <FadeIn delay={0.4}>
          <div className='mt-12 text-center'>
            <Button asChild>
              <Link href='/proceso'>
                {t('cta')}
                <ArrowRight className='ml-2 h-4 w-4' />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
