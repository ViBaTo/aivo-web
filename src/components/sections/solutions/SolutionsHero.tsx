'use client'

import { useTranslations } from 'next-intl'
import { FadeIn } from '@/components/animations'

export function SolutionsHero() {
  const t = useTranslations()

  return (
    <section className='bg-gradient-hero pt-32 pb-20'>
      <div className='container-custom'>
        <FadeIn className='mx-auto max-w-3xl text-center'>
          <h1 className='font-display text-4xl font-bold text-white sm:text-5xl md:text-6xl'>
            Soluciones de IA que funcionan
          </h1>
          <p className='mt-6 text-xl text-gray-300'>
            Cada proyecto es único. Aquí están las piezas que usamos para
            construirlo.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
