'use client'

import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'motion/react'
import Image from 'next/image'
import { Link, usePathname } from '@/i18n/routing'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants'
import { CTA_HREF } from '@/lib/cta'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from './LanguageSwitcher'

function useValenciaTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Madrid'
      }).format(new Date())
    const first = setTimeout(() => setTime(fmt()), 0)
    const id = setInterval(() => setTime(fmt()), 30_000)
    return () => {
      clearTimeout(first)
      clearInterval(id)
    }
  }, [])
  return time
}

export function Header() {
  const t = useTranslations('nav')
  const tCommon = useTranslations('common')
  const locale = useLocale()
  const pathname = usePathname()
  const time = useValenciaTime()
  const [isScrolled, setIsScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    const raf = requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const dark = isScrolled || open

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
          dark ? 'bg-ink text-paper' : 'bg-paper text-ink'
        )}
      >
        <nav className='wrap flex h-16 items-center justify-between gap-8 lg:h-[4.5rem]'>
          <Link
            href='/'
            className='relative z-50 col-span-6 flex items-center lg:col-span-3 xl:col-span-3'
            aria-label={SITE_CONFIG.name}
          >
            <Image
              src='/logos/logoAIVo.svg'
              alt={SITE_CONFIG.name}
              width={278}
              height={162}
              className={cn(
                'h-7 w-auto brightness-0 transition-[filter] duration-500',
                dark && 'invert'
              )}
              priority
              unoptimized
            />
          </Link>

          <div className='label col-span-2 hidden text-steel xl:block'>
            Valencia, ES {time && `— ${time}`}
          </div>

          <ul className='col-span-5 hidden items-center gap-6 lg:flex xl:col-span-4'>
            {NAV_ITEMS.map((item, i) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className={cn(
                    'label link-underline whitespace-nowrap transition-opacity',
                    pathname === item.href ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  )}
                >
                  <span className='mr-1 text-steel'>0{i + 1}</span>
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>

          <div className='col-span-6 flex items-center justify-end gap-6 lg:col-span-4 xl:col-span-3'>
            <div className='hidden lg:block'>
              <LanguageSwitcher />
            </div>
            <Link
              href={CTA_HREF}
              data-cta='header'
              className='group hidden h-11 shrink-0 whitespace-nowrap items-center gap-3 bg-signal px-5 text-[0.95rem] font-medium text-ink transition-colors hover:bg-paper lg:flex'
            >
              {locale === 'es' ? 'Discovery Call' : 'Discovery Call'}
              <span className='label opacity-70'>30 min</span>
              <span className='transition-transform duration-300 group-hover:translate-x-1'>→</span>
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className='label relative z-50 lg:hidden'
              aria-label={open ? tCommon('closeMenu') : tCommon('openMenu')}
            >
              {open ? (locale === 'es' ? 'Cerrar' : 'Close') : (locale === 'es' ? 'Menú' : 'Menu')}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className='fixed inset-0 z-40 flex flex-col bg-ink px-6 pt-24 pb-20 text-paper lg:hidden'
          >
            <ul className='flex flex-col'>
              {NAV_ITEMS.map((item, i) => (
                <li key={item.key} className='border-t border-paper/15'>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className='flex items-baseline gap-4 py-4'
                  >
                    <span className='label text-steel'>0{i + 1}</span>
                    <span className='display text-5xl'>{t(item.key)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className='mt-auto flex items-end justify-between'>
              <LanguageSwitcher />
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className='label'>
                {SITE_CONFIG.contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
