'use client'

import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/animations'

export function CrossSellBanner() {
  const t = useTranslations('crossSell')

  return (
    <section className='border-t border-gray-200 bg-gray-50 py-12'>
      <div className='container-custom'>
        <FadeIn>
          <div className='flex flex-col items-center justify-center gap-4 text-center'>
            <p className='text-lg text-gray-600'>
              {t('title')}
            </p>
            <a
              href='https://vibato.io'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 font-display text-sm font-semibold text-black transition-colors hover:text-gray-600'
            >
              {t('cta')}
              <ArrowRight className='h-4 w-4' />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
