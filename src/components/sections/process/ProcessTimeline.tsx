'use client'

import { useTranslations } from 'next-intl'
import {
  Search,
  PenTool,
  Code,
  Rocket,
  TrendingUp,
  CheckCircle
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'

const PROCESS_STEPS = [
  { key: 'discovery', icon: Search },
  { key: 'design', icon: PenTool },
  { key: 'development', icon: Code },
  { key: 'launch', icon: Rocket },
  { key: 'evolution', icon: TrendingUp }
] as const

export function ProcessTimeline() {
  const t = useTranslations('process')

  return (
    <section className='section-padding bg-white'>
      <div className='container-custom'>
        <div className='relative'>
          {/* Vertical line */}
          <div className='absolute left-8 top-0 bottom-0 hidden w-0.5 bg-gray-200 lg:left-1/2 lg:block lg:-translate-x-1/2' />

          <StaggerContainer className='space-y-12' staggerDelay={0.15}>
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 0

              return (
                <StaggerItem key={step.key}>
                  <div
                    className={`relative flex flex-col lg:flex-row ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className='absolute left-8 top-0 z-10 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-black bg-white lg:left-1/2 lg:block' />

                    {/* Content */}
                    <div className='flex-1 lg:w-1/2 lg:px-12'>
                      <Card className='relative overflow-hidden'>
                        {/* Step number badge */}
                        <Badge
                          variant='accent'
                          className='absolute top-4 right-4'
                        >
                          {t(`steps.${step.key}.week`)}
                        </Badge>

                        <CardContent className='p-6'>
                          {/* Icon and title */}
                          <div className='flex items-center gap-4'>
                            <div className='flex h-14 w-14 items-center justify-center rounded-xl bg-black'>
                              <Icon className='h-7 w-7 text-white' />
                            </div>
                            <div>
                              <span className='text-sm font-medium text-gray-500'>
                                {t('phase')} {index + 1}
                              </span>
                              <h3 className='font-display text-xl font-bold text-black'>
                                {t(`steps.${step.key}.title`)}
                              </h3>
                            </div>
                          </div>

                          {/* Description */}
                          <p className='mt-4 text-gray-600'>
                            {t(`steps.${step.key}.description`)}
                          </p>

                          {/* Details list */}
                          <div className='mt-4 space-y-2'>
                            <p className='text-xs font-semibold uppercase tracking-wider text-gray-500'>
                              {t('whatWeDo')}
                            </p>
                            <ul className='space-y-2'>
                              {[0, 1, 2].map((i) => (
                                <li
                                  key={i}
                                  className='flex items-start gap-2 text-sm text-gray-600'
                                >
                                  <CheckCircle className='mt-0.5 h-4 w-4 shrink-0 text-success' />
                                  {t(`steps.${step.key}.details.${i}`)}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Deliverables */}
                          <div className='mt-4 rounded-lg bg-black/5 p-3'>
                            <p className='text-xs font-semibold uppercase tracking-wider text-black'>
                              {t('deliverablesLabel')}
                            </p>
                            <p className='mt-1 text-sm text-gray-700'>
                              {t(`steps.${step.key}.deliverables`)}
                            </p>
                          </div>

                          {/* Your role */}
                          <div className='mt-4 rounded-lg bg-gray-50 p-3'>
                            <p className='text-xs font-semibold uppercase tracking-wider text-gray-500'>
                              {t('yourRoleLabel')}
                            </p>
                            <p className='mt-1 text-sm text-gray-600'>
                              {t(`steps.${step.key}.yourRole`)}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className='hidden flex-1 lg:block lg:w-1/2' />
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
