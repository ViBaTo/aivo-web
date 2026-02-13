'use client'

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import { Link, usePathname } from '@/i18n/routing'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header() {
  const t = useTranslations('nav')
  const tCommon = useTranslations('common')
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-subtle'
            : 'bg-transparent'
        )}
      >
        <div className='container-custom'>
          <nav className='flex h-20 items-center justify-between'>
            {/* Logo */}
            <Link href='/' className='relative z-50 flex items-center gap-2'>
              {/* Reduced logo for mobile */}
              <Image
                src='/logos/logoA.svg'
                alt={SITE_CONFIG.name}
                width={163}
                height={162}
                className={cn(
                  'h-10 w-auto transition-all duration-300 lg:hidden',
                  !isScrolled && !isMobileMenuOpen &&
                    'brightness-0 invert'
                )}
                priority
                unoptimized
              />
              {/* Full logo for desktop */}
              <Image
                src='/logos/logoAIVo.svg'
                alt={SITE_CONFIG.name}
                width={278}
                height={162}
                className={cn(
                  'hidden h-10 w-auto transition-all duration-300 lg:block',
                  !isScrolled &&
                    'brightness-0 invert sepia saturate-[5] hue-rotate-15'
                )}
                priority
                unoptimized
              />
            </Link>

            {/* Desktop Navigation */}
            <div className='hidden items-center gap-8 lg:flex'>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    'relative text-sm font-medium transition-colors hover:text-gray-900',
                    pathname === item.href ? 'text-black' : 'text-gray-600'
                  )}
                >
                  {t(item.key)}
                  {pathname === item.href && (
                    <motion.div
                      layoutId='activeNav'
                      className='absolute -bottom-1 left-0 right-0 h-0.5 bg-black'
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop Right Section */}
            <div className='hidden items-center gap-4 lg:flex'>
              <LanguageSwitcher />
              <Button asChild>
                <Link href='/contacto'>{t('contact')}</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className='relative z-50 flex h-10 w-10 items-center justify-center lg:hidden'
              aria-label={isMobileMenuOpen ? tCommon('closeMenu') : tCommon('openMenu')}
            >
              {isMobileMenuOpen ? (
                <X className='h-6 w-6 text-black' />
              ) : (
                <Menu
                  className={cn(
                    'h-6 w-6 transition-colors duration-300',
                    isScrolled ? 'text-black' : 'text-white'
                  )}
                />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className='fixed inset-0 z-40 bg-white lg:hidden'
          >
            <div className='flex h-full flex-col pt-24 px-6'>
              <nav className='flex flex-col gap-2'>
                {NAV_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'block py-3 text-2xl font-display font-semibold transition-colors',
                        pathname === item.href
                          ? 'text-black'
                          : 'text-gray-600 hover:text-black'
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className='mt-8 flex flex-col gap-4'>
                <LanguageSwitcher />
                <Button asChild size='lg' className='w-full'>
                  <Link href='/contacto'>{t('contact')}</Link>
                </Button>
              </div>

              {/* Contact Info */}
              <div className='mt-auto pb-8'>
                <p className='text-sm text-gray-500'>
                  {SITE_CONFIG.contact.email}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
