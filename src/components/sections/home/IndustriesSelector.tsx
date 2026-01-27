'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'motion/react'
import {
  Stethoscope,
  Factory,
  ShoppingBag,
  Briefcase,
  Building2,
  UtensilsCrossed,
  ArrowRight
} from 'lucide-react'
import { Link } from '@/i18n/routing'
import { INDUSTRIES, type IndustryId } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { FadeIn } from '@/components/animations'

const INDUSTRY_ICONS: Record<
  IndustryId,
  React.ComponentType<{ className?: string }>
> = {
  healthcare: Stethoscope,
  industrial: Factory,
  retail: ShoppingBag,
  services: Briefcase,
  realestate: Building2,
  hospitality: UtensilsCrossed
}

export function IndustriesSelector() {
  const t = useTranslations('industries')
  const [activeIndustry, setActiveIndustry] = useState<IndustryId>('healthcare')

  const activeIndustryData = INDUSTRIES.find(
    (ind) => ind.id === activeIndustry
  )!
  const Icon = INDUSTRY_ICONS[activeIndustry]

  return (
    <section id='industries' className='section-padding bg-white'>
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

        {/* Industries selector */}
        <FadeIn delay={0.2}>
          <div className='mt-12 flex flex-wrap justify-center gap-3'>
            {INDUSTRIES.map((industry) => {
              const IndustryIcon = INDUSTRY_ICONS[industry.id]
              const isActive = activeIndustry === industry.id

              return (
                <button
                  key={industry.id}
                  onClick={() => setActiveIndustry(industry.id)}
                  className={cn(
                    'flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-midnight text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  )}
                >
                  <IndustryIcon className='h-4 w-4' />
                  {t(`${industry.id}.name`)}
                </button>
              )
            })}
          </div>
        </FadeIn>

        {/* Industry content */}
        <div className='mt-12'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeIndustry}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className='grid gap-8 lg:grid-cols-2'
            >
              {/* Left: Pain points */}
              <div className='rounded-2xl bg-midnight-deeper p-8 text-white'>
                <div className='mb-6 flex items-center gap-3'>
                  <div
                    className='flex h-12 w-12 items-center justify-center rounded-xl'
                    style={{ backgroundColor: `${activeIndustryData.color}20` }}
                  >
                    <Icon
                      className='h-6 w-6'
                      style={{ color: activeIndustryData.color }}
                    />
                  </div>
                  <div>
                    <h3 className='font-display text-xl font-bold'>
                      {t(`${activeIndustry}.name`)}
                    </h3>
                    <p className='text-sm text-gray-400'>
                      {t(`${activeIndustry}.description`)}
                    </p>
                  </div>
                </div>

                <h4 className='mb-4 text-sm font-semibold uppercase tracking-wider text-gray-400'>
                  Pain Points
                </h4>
                <ul className='space-y-3'>
                  {[0, 1, 2, 3].map((index) => (
                    <li key={index} className='flex items-start gap-3'>
                      <span className='mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent' />
                      <span className='text-gray-300'>
                        {t(`${activeIndustry}.painPoints.${index}`)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: Use cases */}
              <div className='space-y-4'>
                <h4 className='text-sm font-semibold uppercase tracking-wider text-gray-500'>
                  Soluciones
                </h4>
                {[0, 1, 2].map((index) => (
                  <div
                    key={index}
                    className='rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-accent hover:shadow-md'
                  >
                    <h5 className='font-display text-lg font-semibold text-midnight'>
                      {t(`${activeIndustry}.useCases.${index}.title`)}
                    </h5>
                    <p className='mt-2 text-gray-600'>
                      {t(`${activeIndustry}.useCases.${index}.description`)}
                    </p>
                  </div>
                ))}

                <Button variant='outline' asChild className='mt-6 w-full'>
                  <Link href={`/industrias/${activeIndustryData.slug}`}>
                    {t('cta')}
                    <ArrowRight className='ml-2 h-4 w-4' />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
