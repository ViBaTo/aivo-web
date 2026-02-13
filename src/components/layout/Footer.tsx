import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { Heart, Linkedin, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants'
import { getCurrentYear } from '@/lib/utils'

const PRODUCTS = [
  { name: 'FlipBook', url: 'https://flip.vibato.io' },
  { name: 'Dossier', url: 'https://dossier.vibato.io' }
] as const

export function Footer() {
  const t = useTranslations()

  return (
    <footer className='bg-midnight-deeper text-white'>
      <div className='container-custom section-padding'>
        {/* Main Footer Content */}
        <div className='grid gap-12 md:grid-cols-2 lg:grid-cols-5'>
          {/* Brand Column */}
          <div className='lg:col-span-1'>
            <Link href='/' className='inline-block'>
              <Image
                src='/logos/logoAIVo.svg'
                alt={SITE_CONFIG.name}
                width={278}
                height={162}
                className='h-10 w-auto brightness-0 invert'
                unoptimized
              />
            </Link>
            <p className='mt-4 text-sm text-gray-400'>{t('footer.tagline')}</p>
            {/* Social Links */}
            <div className='mt-6 flex gap-4'>
              {SITE_CONFIG.social.linkedin && (
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-gray-400 transition-colors hover:bg-white hover:text-black'
                  aria-label='LinkedIn'
                >
                  <Linkedin className='h-5 w-5' />
                </a>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className='font-display text-sm font-semibold uppercase tracking-wider text-gray-400'>
              {t('footer.navigation')}
            </h3>
            <ul className='mt-4 space-y-3'>
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className='text-sm text-gray-300 transition-colors hover:text-accent'
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Column */}
          <div>
            <h3 className='font-display text-sm font-semibold uppercase tracking-wider text-gray-400'>
              {t('footer.products')}
            </h3>
            <ul className='mt-4 space-y-3'>
              {PRODUCTS.map((product) => (
                <li key={product.name}>
                  <a
                    href={product.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-1 text-sm text-gray-300 transition-colors hover:text-accent'
                  >
                    {product.name}
                    <ExternalLink className='h-3 w-3' />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href='https://vibato.io'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center gap-1 text-sm text-gray-300 transition-colors hover:text-accent'
                >
                  {t('footer.viewAll')}
                  <ExternalLink className='h-3 w-3' />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className='font-display text-sm font-semibold uppercase tracking-wider text-gray-400'>
              {t('footer.contact')}
            </h3>
            <ul className='mt-4 space-y-3'>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className='text-sm text-gray-300 transition-colors hover:text-accent'
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.location.mapsUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-sm text-gray-300 transition-colors hover:text-accent'
                >
                  {SITE_CONFIG.location.address},{' '}
                  {SITE_CONFIG.location.postalCode} {SITE_CONFIG.location.city}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className='font-display text-sm font-semibold uppercase tracking-wider text-gray-400'>
              {t('footer.legal')}
            </h3>
            <ul className='mt-4 space-y-3'>
              <li>
                <Link
                  href='/privacidad'
                  className='text-sm text-gray-300 transition-colors hover:text-accent'
                >
                  {t('footer.privacy')}
                </Link>
              </li>
              <li>
                <Link
                  href='/legal'
                  className='text-sm text-gray-300 transition-colors hover:text-accent'
                >
                  {t('footer.legalNotice')}
                </Link>
              </li>
              <li>
                <Link
                  href='/cookies'
                  className='text-sm text-gray-300 transition-colors hover:text-accent'
                >
                  {t('footer.cookies')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='mt-12 flex flex-col items-center justify-between gap-4 border-t border-midnight-light/30 pt-8 md:flex-row'>
          <p className='text-sm text-gray-400'>
            {t('footer.copyright', { year: getCurrentYear() })}
          </p>
          <p className='flex items-center gap-1 text-sm text-gray-400'>
            {t('footer.madeWith')}{' '}
            <Heart className='h-4 w-4 fill-accent text-accent' /> {t('common.madeIn')}{' '}
            {SITE_CONFIG.location.city}
          </p>
        </div>
      </div>
    </footer>
  )
}
