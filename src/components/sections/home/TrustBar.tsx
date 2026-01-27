'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'motion/react'
import { FadeIn } from '@/components/animations'

// Placeholder for client logos - replace with actual logos
const PLACEHOLDER_LOGOS = [
  { name: 'Company 1', width: 120 },
  { name: 'Company 2', width: 100 },
  { name: 'Company 3', width: 140 },
  { name: 'Company 4', width: 110 },
  { name: 'Company 5', width: 130 },
  { name: 'Company 6', width: 100 }
]

export function TrustBar() {
  const t = useTranslations('trustBar')

  return (
    <section id='trust-bar' className='bg-gray-50 py-16'>
      <div className='container-custom'>
        <FadeIn>
          <p className='text-center text-sm font-medium uppercase tracking-wider text-gray-500'>
            {t('title')}
          </p>
        </FadeIn>

        {/* Marquee container */}
        <div className='mt-10 overflow-hidden'>
          <motion.div
            className='flex items-center gap-16'
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear'
            }}
          >
            {/* Double the logos for seamless loop */}
            {[...PLACEHOLDER_LOGOS, ...PLACEHOLDER_LOGOS].map((logo, index) => (
              <div
                key={`${logo.name}-${index}`}
                className='flex h-12 shrink-0 items-center justify-center'
                style={{ width: logo.width }}
              >
                {/* Placeholder logo - replace with actual Image component */}
                <div className='flex h-full w-full items-center justify-center rounded bg-gray-200 px-4'>
                  <span className='text-xs font-medium text-gray-400'>
                    {logo.name}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
