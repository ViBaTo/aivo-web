'use client'

import { useLocale, useTranslations } from 'next-intl'
import { usePathname, useRouter } from '@/i18n/routing'
import { locales, localeNames, type Locale } from '@/i18n/config'
import { Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('common')

  const handleLocaleChange = (newLocale: Locale) => {
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <div className='flex items-center gap-1'>
      <Globe className='h-4 w-4 text-gray-500' />
      <div className='flex items-center gap-1'>
        {locales.map((loc, index) => (
          <span key={loc} className='flex items-center'>
            <button
              onClick={() => handleLocaleChange(loc)}
              className={cn(
                'px-1 py-0.5 text-sm font-medium uppercase transition-colors',
                locale === loc
                  ? 'text-accent'
                  : 'text-gray-500 hover:text-midnight'
              )}
              aria-label={`${t('language')}: ${localeNames[loc]}`}
            >
              {loc}
            </button>
            {index < locales.length - 1 && (
              <span className='text-gray-300'>|</span>
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
