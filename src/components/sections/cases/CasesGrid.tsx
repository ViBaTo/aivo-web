'use client'

import { useTranslations } from 'next-intl'
import { ArrowRight, Factory, Ruler, Truck } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'

const CAPABILITIES = [
  {
    key: 'industrial',
    icon: Factory,
    gradient: 'from-indigo-600 to-indigo-900'
  },
  {
    key: 'architecture',
    icon: Ruler,
    gradient: 'from-amber-600 to-amber-900'
  },
  {
    key: 'logistics',
    icon: Truck,
    gradient: 'from-teal-600 to-teal-900'
  }
] as const

export function CasesGrid() {
  const t = useTranslations()

  return (
    <section className='section-padding bg-white'>
      <div className='container-custom'>
        {/* Capabilities grid */}
        <StaggerContainer className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'>
          {CAPABILITIES.map((cap) => (
            <StaggerItem key={cap.key}>
              <Card hover className='h-full overflow-hidden'>
                {/* Icon header */}
                <div
                  className={`relative flex h-48 items-center justify-center bg-linear-to-br ${cap.gradient}`}
                >
                  <cap.icon className='h-16 w-16 text-white/20' strokeWidth={1.5} />
                  <Badge variant='accent' className='absolute left-4 top-4'>
                    {t(`cases.capabilities.${cap.key}.industry`)}
                  </Badge>
                </div>

                <CardContent className='p-6'>
                  <h3 className='font-display text-xl font-semibold text-black'>
                    {t(`cases.capabilities.${cap.key}.title`)}
                  </h3>

                  <p className='mt-3 text-sm text-gray-600'>
                    {t(`cases.capabilities.${cap.key}.description`)}
                  </p>

                  {/* Detail bullets */}
                  <ul className='mt-4 space-y-2'>
                    {(['point1', 'point2', 'point3'] as const).map((point) => (
                      <li
                        key={point}
                        className='flex items-start gap-2 text-sm text-gray-600'
                      >
                        <span className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black' />
                        {t(`cases.capabilities.${cap.key}.${point}`)}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href='/contacto'
                    className='mt-6 flex items-center text-sm font-medium text-black transition-colors hover:text-gray-600'
                  >
                    {t('cases.talkToUs')}
                    <ArrowRight className='ml-1 h-4 w-4 transition-transform group-hover:translate-x-1' />
                  </Link>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
