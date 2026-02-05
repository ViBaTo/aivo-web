'use client'

import { useTranslations } from 'next-intl'
import {
  Mail,
  MapPin,
  Clock,
  Shield,
  CheckCircle,
  Calendar
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

export function ContactInfo() {
  const t = useTranslations('contact')

  return (
    <div className='space-y-6'>
      {/* Discovery Call Card */}
      <Card variant='gradient' className='p-6'>
        <div className='mb-4 flex items-center gap-3'>
          <Calendar className='h-6 w-6 text-accent' />
          <h3 className='font-display text-lg font-bold text-white'>
            {t('options.call.title')}
          </h3>
        </div>
        <p className='mb-6 text-gray-300'>{t('options.call.description')}</p>
        <Button
          variant='primary'
          size='lg'
          className='w-full'
          onClick={() => window.open(SITE_CONFIG.contact.calendly, '_blank')}
        >
          <Calendar className='mr-2 h-5 w-5' />
          Agendar llamada
        </Button>
      </Card>

      {/* Contact details */}
      <Card className='p-6'>
        <h3 className='font-display text-lg font-bold text-black'>
          {t('info.email')}
        </h3>
        <a
          href={`mailto:${SITE_CONFIG.contact.email}`}
          className='mt-2 block text-black underline hover:text-gray-600'
        >
          {SITE_CONFIG.contact.email}
        </a>

        <div className='mt-6'>
          <h3 className='font-display text-lg font-bold text-black'>
            {t('info.location')}
          </h3>
          <a
            href={SITE_CONFIG.location.mapsUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='mt-2 flex items-center gap-2 text-gray-600 hover:text-black transition-colors'
          >
            <MapPin className='h-4 w-4 text-gray-400' />
            {SITE_CONFIG.location.address}, {SITE_CONFIG.location.postalCode}{' '}
            {SITE_CONFIG.location.city}
          </a>
        </div>

        <div className='mt-6'>
          <h3 className='font-display text-lg font-bold text-black'>
            {t('info.response')}
          </h3>
          <p className='mt-2 flex items-center gap-2 text-gray-600'>
            <Clock className='h-4 w-4 text-gray-400' />
            {t('info.responseTime')}
          </p>
        </div>
      </Card>

      {/* Trust badges */}
      <Card className='p-6 bg-gray-50 border-0'>
        <ul className='space-y-3'>
          <li className='flex items-center gap-3 text-sm text-gray-600'>
            <Shield className='h-5 w-5 text-success' />
            {t('trust.noSpam')}
          </li>
          <li className='flex items-center gap-3 text-sm text-gray-600'>
            <CheckCircle className='h-5 w-5 text-success' />
            {t('trust.personalized')}
          </li>
          <li className='flex items-center gap-3 text-sm text-gray-600'>
            <Clock className='h-5 w-5 text-success' />
            {t('trust.fast')}
          </li>
        </ul>
      </Card>
    </div>
  )
}
