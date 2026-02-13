'use client'

import { useTranslations } from 'next-intl'
import { FadeIn } from '@/components/animations'
import { Card } from '@/components/ui/Card'

export function AboutStory() {
  const t = useTranslations('about')

  return (
    <section className='section-padding bg-white'>
      <div className='container-custom'>
        <div className='mx-auto max-w-3xl'>
          <FadeIn>
            <h2 className='font-display text-3xl font-bold text-black sm:text-4xl'>
              {t('story.title')}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className='mt-8 space-y-6 text-lg leading-relaxed text-gray-600'>
              <p>{t('story.content')}</p>
            </div>
          </FadeIn>

          {/* Products born from AIVO */}
          <FadeIn delay={0.2}>
            <Card className='mt-12 border border-gray-200 bg-gray-50 p-8'>
              <h3 className='font-display text-xl font-bold text-black'>
                {t('products.title')}
              </h3>
              <p className='mt-4 text-gray-600'>{t('products.description')}</p>
            </Card>
          </FadeIn>

          {/* VIBATO Bespoke connection */}
          <FadeIn delay={0.3}>
            <Card className='mt-6 bg-midnight-deeper p-8 text-white'>
              <span className='inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent'>
                VIBATO Bespoke
              </span>
              <h3 className='mt-3 font-display text-xl font-bold text-accent'>
                {t('vibato.title')}
              </h3>
              <p className='mt-4 text-gray-300'>{t('vibato.description')}</p>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
