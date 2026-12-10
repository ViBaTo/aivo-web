'use client'

import { useLocale } from 'next-intl'
import { Link } from '@/i18n/routing'
import { CTA_HREF } from '@/lib/cta'

export function MobileCtaBar() {
  const locale = useLocale()
  return (
    <Link
      href={CTA_HREF}
      data-cta='mobile-bar'
      className='fixed inset-x-0 bottom-0 z-40 flex h-14 items-center justify-between bg-signal px-6 text-ink lg:hidden'
    >
      <span className='label'>
        {locale === 'es' ? 'Discovery Call — 30 min' : 'Discovery Call — 30 min'}
      </span>
      <span className='text-lg font-medium'>
        {locale === 'es' ? 'Agendar' : 'Book'} →
      </span>
    </Link>
  )
}
