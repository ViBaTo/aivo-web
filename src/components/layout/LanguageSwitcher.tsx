'use client'

import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/routing'
import { locales, localeNames, type Locale } from '@/i18n/config'
import { cn } from '@/lib/utils'

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('common')

  return (
    <div className='label flex items-center gap-2'>
      {locales.map((loc, index) => (
        <span key={loc} className='flex items-center gap-2'>
          <button
            onClick={() => router.replace(pathname, { locale: loc as Locale })}
            className={cn(
              'uppercase transition-opacity',
              locale === loc ? 'opacity-100' : 'opacity-45 hover:opacity-100'
            )}
            aria-label={`${t('language')}: ${localeNames[loc]}`}
          >
            {loc}
          </button>
          {index < locales.length - 1 && <span className='opacity-30'>/</span>}
        </span>
      ))}
    </div>
  )
}
