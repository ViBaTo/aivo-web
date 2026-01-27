import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import {
  Stethoscope,
  Factory,
  ShoppingBag,
  Briefcase,
  Building2,
  UtensilsCrossed,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { Link } from '@/i18n/routing'
import { INDUSTRIES, type IndustryId } from '@/lib/constants'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'
import { FinalCTA } from '@/components/sections/home/FinalCTA'

const INDUSTRY_ICONS: Record<
  IndustryId,
  React.ComponentType<{ className?: string }>
> = {
  healthcare: Stethoscope,
  industrial: Factory,
  retail: ShoppingBag,
  services: Briefcase,
  realestate: Building2,
  hospitality: UtensilsCrossed
}

interface IndustryPageProps {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({
  params
}: IndustryPageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const industry = INDUSTRIES.find((ind) => ind.slug === slug)

  if (!industry) {
    return { title: 'Industry not found' }
  }

  const t = await getTranslations({ locale, namespace: 'industries' })

  return {
    title: `${t(`${industry.id}.name`)} | AIVO`,
    description: t(`${industry.id}.description`)
  }
}

export async function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }))
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const industry = INDUSTRIES.find((ind) => ind.slug === slug)

  if (!industry) {
    notFound()
  }

  const t = await getTranslations({ locale, namespace: 'industries' })
  const Icon = INDUSTRY_ICONS[industry.id]

  return (
    <>
      {/* Hero */}
      <section className='bg-gradient-hero pt-32 pb-20'>
        <div className='container-custom'>
          <FadeIn className='mx-auto max-w-3xl text-center'>
            <Badge
              variant='accent'
              className='mb-4'
              style={{
                backgroundColor: `${industry.color}20`,
                color: industry.color
              }}
            >
              <Icon className='mr-1 h-4 w-4' />
              {t(`${industry.id}.name`)}
            </Badge>
            <h1 className='font-display text-4xl font-bold text-white sm:text-5xl md:text-6xl'>
              IA para {t(`${industry.id}.name`)}
            </h1>
            <p className='mt-6 text-xl text-gray-300'>
              {t(`${industry.id}.description`)}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Pain Points */}
      <section className='section-padding bg-white'>
        <div className='container-custom'>
          <FadeIn>
            <h2 className='text-center font-display text-3xl font-bold text-midnight sm:text-4xl'>
              Entendemos tus retos
            </h2>
          </FadeIn>

          <StaggerContainer className='mt-12 grid gap-6 md:grid-cols-2'>
            {[0, 1, 2, 3].map((index) => (
              <StaggerItem key={index}>
                <Card hover className='h-full p-6'>
                  <CardContent className='flex items-start gap-4 p-0'>
                    <div
                      className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg'
                      style={{ backgroundColor: `${industry.color}20` }}
                    >
                      <span
                        className='text-lg font-bold'
                        style={{ color: industry.color }}
                      >
                        {index + 1}
                      </span>
                    </div>
                    <p className='text-lg text-gray-700'>
                      {t(`${industry.id}.painPoints.${index}`)}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Solutions */}
      <section className='section-padding bg-gray-50'>
        <div className='container-custom'>
          <FadeIn>
            <h2 className='text-center font-display text-3xl font-bold text-midnight sm:text-4xl'>
              Soluciones para tu sector
            </h2>
            <p className='mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600'>
              Casos de uso probados que están transformando empresas como la
              tuya
            </p>
          </FadeIn>

          <StaggerContainer className='mt-12 grid gap-8 md:grid-cols-3'>
            {[0, 1, 2].map((index) => (
              <StaggerItem key={index}>
                <Card hover className='h-full overflow-hidden'>
                  <div
                    className='h-2'
                    style={{ backgroundColor: industry.color }}
                  />
                  <CardContent className='p-6'>
                    <h3 className='font-display text-xl font-bold text-midnight'>
                      {t(`${industry.id}.useCases.${index}.title`)}
                    </h3>
                    <p className='mt-3 text-gray-600'>
                      {t(`${industry.id}.useCases.${index}.description`)}
                    </p>
                    <div className='mt-4 flex items-center gap-2 text-sm font-medium text-success'>
                      <CheckCircle className='h-4 w-4' />
                      Resultados probados
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className='section-padding bg-white'>
        <div className='container-custom'>
          <FadeIn>
            <Card className='bg-midnight-deeper p-8 text-center text-white md:p-12'>
              <h2 className='font-display text-3xl font-bold'>
                Hablemos de tu{' '}
                {slug === 'salud'
                  ? 'clínica'
                  : slug === 'industrial'
                    ? 'fábrica'
                    : slug === 'retail'
                      ? 'tienda'
                      : slug === 'servicios'
                        ? 'despacho'
                        : slug === 'inmobiliario'
                          ? 'inmobiliaria'
                          : 'hotel'}
              </h2>
              <p className='mx-auto mt-4 max-w-xl text-gray-300'>
                30 minutos para entender tu caso y explorar cómo la IA puede
                transformar tu operativa.
              </p>
              <Button asChild size='lg' className='mt-8'>
                <Link href='/contacto'>
                  Agenda una Discovery Call
                  <ArrowRight className='ml-2 h-5 w-5' />
                </Link>
              </Button>
            </Card>
          </FadeIn>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
