'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'motion/react'
import { Calendar, Shield, Clock } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/animations'

export function FinalCTA() {
  const t = useTranslations('cta')

  return (
    <section className='relative overflow-hidden bg-gradient-hero py-24 lg:py-32'>
      {/* Background effects */}
      <div className='absolute inset-0'>
        <div className='absolute -top-1/2 -right-1/2 h-full w-full rounded-full bg-accent/10 blur-3xl' />
        <div className='absolute -bottom-1/2 -left-1/2 h-full w-full rounded-full bg-midnight-light/30 blur-3xl' />
      </div>

      <div className='container-custom relative'>
        <div className='mx-auto max-w-3xl text-center'>
          <FadeIn>
            <h2 className='font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl'>
              {t('title')}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className='mt-6 text-xl text-gray-300'>{t('subtitle')}</p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className='mt-10'>
              <Button size='xl' asChild className='animate-pulse-glow'>
                <Link href='/contacto'>
                  <Calendar className='mr-2 h-5 w-5' />
                  {t('button')}
                </Link>
              </Button>
            </div>
          </FadeIn>

          {/* Trust badges */}
          <FadeIn delay={0.3}>
            <div className='mt-12 flex flex-wrap items-center justify-center gap-8'>
              <div className='flex items-center gap-2 text-gray-400'>
                <Shield className='h-5 w-5 text-accent' />
                <span className='text-sm'>{t('trust.noCommitment')}</span>
              </div>
              <div className='flex items-center gap-2 text-gray-400'>
                <span className='text-accent'>✓</span>
                <span className='text-sm'>{t('trust.personalized')}</span>
              </div>
              <div className='flex items-center gap-2 text-gray-400'>
                <Clock className='h-5 w-5 text-accent' />
                <span className='text-sm'>{t('trust.fastResponse')}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
