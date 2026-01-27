'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { scrollToElement } from '@/lib/utils'

export function Hero() {
  const t = useTranslations('hero')

  return (
    <section className='relative min-h-screen overflow-hidden bg-gradient-hero'>
      {/* Animated background particles */}
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute -top-1/2 -left-1/2 h-full w-full animate-pulse-glow rounded-full bg-midnight-light/20 blur-3xl' />
        <div
          className='absolute -bottom-1/2 -right-1/2 h-full w-full animate-pulse-glow rounded-full bg-accent/10 blur-3xl'
          style={{ animationDelay: '1.5s' }}
        />

        {/* Grid pattern overlay */}
        <div
          className='absolute inset-0 opacity-[0.03]'
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      {/* Content */}
      <div className='container-custom relative flex min-h-screen flex-col items-center justify-center pt-20 text-center'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className='max-w-4xl'
        >
          {/* Main headline */}
          <h1 className='font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl'>
            {t('title')}
            <br />
            <span className='text-gradient'>{t('titleAccent')}</span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.21, 0.47, 0.32, 0.98]
            }}
            className='mx-auto mt-6 max-w-2xl text-lg text-gray-300 sm:text-xl'
          >
            {t('subtitle')}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
              ease: [0.21, 0.47, 0.32, 0.98]
            }}
            className='mt-10'
          >
            <Button
              size='xl'
              onClick={() => scrollToElement('industries')}
              className='group'
            >
              {t('cta')}
              <ArrowDown className='ml-2 h-5 w-5 transition-transform group-hover:translate-y-1' />
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className='absolute bottom-12 left-1/2 -translate-x-1/2'
        >
          <button
            onClick={() => scrollToElement('trust-bar')}
            className='flex flex-col items-center gap-2 text-gray-400 transition-colors hover:text-accent'
            aria-label={t('scroll')}
          >
            <span className='text-xs uppercase tracking-wider'>
              {t('scroll')}
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <ArrowDown className='h-5 w-5' />
            </motion.div>
          </button>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className='absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent' />
    </section>
  )
}
