import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { ArrowLeft, Clock, Tag } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { FadeIn } from '@/components/animations'
import { FinalCTA } from '@/components/sections/home/FinalCTA'

// Sample case data - replace with actual data fetching from markdown/CMS
const CASES_DATA: Record<
  string,
  {
    title: string
    industry: string
    industryLabel: string
    metric: string
    metricLabel: string
    duration: string
    challenge: string
    solution: string
    results: string[]
    technologies: string[]
  }
> = {
  'clinica-estetica-premium': {
    title: 'Clínica Estética Premium',
    industry: 'healthcare',
    industryLabel: 'Salud',
    metric: '-70%',
    metricLabel: 'tiempo de gestión',
    duration: '8 semanas',
    challenge:
      'La clínica gestionaba más de 200 citas semanales de forma manual. El equipo de recepción dedicaba el 80% de su tiempo a llamadas de confirmación, reagendamiento y responder consultas repetitivas. Los no-shows alcanzaban el 25% y se perdían oportunidades por falta de seguimiento.',
    solution:
      'Implementamos un sistema integral de automatización que incluye un chatbot de WhatsApp para gestión de citas, recordatorios automáticos personalizados, y un asistente de triaje que cualifica pacientes antes de su primera visita. El sistema se integró con su software de gestión clínica existente.',
    results: [
      'Reducción del 70% en tiempo dedicado a gestión administrativa',
      'No-shows reducidos del 25% al 8%',
      'Aumento del 40% en nuevas consultas cualificadas',
      'Satisfacción del paciente aumentada en 4.8/5'
    ],
    technologies: ['OpenAI GPT-4', 'WhatsApp Business API', 'n8n', 'PostgreSQL']
  },
  'fabricante-componentes': {
    title: 'Fabricante de Componentes',
    industry: 'industrial',
    industryLabel: 'Industrial',
    metric: '+40%',
    metricLabel: 'eficiencia operativa',
    duration: '12 semanas',
    challenge:
      'Una fábrica con 3 líneas de producción experimentaba paradas no planificadas frecuentes, costando miles de euros por hora. El mantenimiento era reactivo y no había forma de predecir fallos antes de que ocurrieran.',
    solution:
      'Desarrollamos un sistema de mantenimiento predictivo que analiza datos de sensores IoT en tiempo real. El sistema utiliza modelos de machine learning para predecir fallos con hasta 72 horas de anticipación, permitiendo mantenimiento planificado.',
    results: [
      'Reducción del 65% en paradas no planificadas',
      'Aumento del 40% en eficiencia operativa',
      'ROI alcanzado en 4 meses',
      'Ahorro estimado de 180.000€ anuales'
    ],
    technologies: ['Python', 'TensorFlow', 'Azure IoT Hub', 'Power BI']
  },
  'ecommerce-moda': {
    title: 'E-commerce de Moda',
    industry: 'retail',
    industryLabel: 'Retail',
    metric: '+85%',
    metricLabel: 'conversión en chat',
    duration: '6 semanas',
    challenge:
      'El e-commerce recibía miles de consultas diarias sobre tallas, disponibilidad y recomendaciones. El equipo de atención al cliente estaba saturado y muchas oportunidades de venta se perdían fuera del horario comercial.',
    solution:
      'Creamos un asistente de ventas inteligente que entiende preferencias de estilo, recomienda productos basándose en el historial del usuario, y guía el proceso de compra. El bot maneja el 85% de las consultas automáticamente.',
    results: [
      'Aumento del 85% en conversión de chats a ventas',
      'Ticket medio aumentado un 23%',
      'Reducción del 60% en carga del equipo de soporte',
      'Disponibilidad 24/7 sin coste adicional'
    ],
    technologies: ['OpenAI', 'Langchain', 'Shopify API', 'Pinecone']
  }
}

interface CasePageProps {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({
  params
}: CasePageProps): Promise<Metadata> {
  const { slug, locale } = await params
  const caseData = CASES_DATA[slug]

  if (!caseData) {
    return { title: 'Case not found' }
  }

  return {
    title: `${caseData.title} | AIVO`,
    description: caseData.challenge.slice(0, 160)
  }
}

export async function generateStaticParams() {
  return Object.keys(CASES_DATA).map((slug) => ({ slug }))
}

export default async function CasePage({ params }: CasePageProps) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const caseData = CASES_DATA[slug]

  if (!caseData) {
    notFound()
  }

  return (
    <>
      {/* Hero */}
      <section className='bg-gradient-hero pt-32 pb-20'>
        <div className='container-custom'>
          <FadeIn>
            <Link
              href='/casos'
              className='mb-6 inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-accent'
            >
              <ArrowLeft className='h-4 w-4' />
              Volver a casos
            </Link>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Badge variant='accent' className='mb-4'>
              {caseData.industryLabel}
            </Badge>
            <h1 className='font-display text-4xl font-bold text-white sm:text-5xl'>
              {caseData.title}
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className='mt-8 flex flex-wrap items-center gap-6'>
              <div className='flex items-baseline gap-2'>
                <span className='font-display text-5xl font-bold text-accent'>
                  {caseData.metric}
                </span>
                <span className='text-gray-300'>{caseData.metricLabel}</span>
              </div>
              <div className='flex items-center gap-2 text-gray-400'>
                <Clock className='h-5 w-5' />
                <span>{caseData.duration}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className='section-padding bg-white'>
        <div className='container-custom'>
          <div className='mx-auto max-w-3xl'>
            {/* Challenge */}
            <FadeIn>
              <h2 className='font-display text-2xl font-bold text-midnight'>
                El Reto
              </h2>
              <p className='mt-4 text-lg leading-relaxed text-gray-600'>
                {caseData.challenge}
              </p>
            </FadeIn>

            {/* Solution */}
            <FadeIn delay={0.1}>
              <h2 className='mt-12 font-display text-2xl font-bold text-midnight'>
                La Solución
              </h2>
              <p className='mt-4 text-lg leading-relaxed text-gray-600'>
                {caseData.solution}
              </p>
            </FadeIn>

            {/* Results */}
            <FadeIn delay={0.2}>
              <h2 className='mt-12 font-display text-2xl font-bold text-midnight'>
                Los Resultados
              </h2>
              <ul className='mt-4 space-y-3'>
                {caseData.results.map((result, index) => (
                  <li
                    key={index}
                    className='flex items-start gap-3 text-lg text-gray-600'
                  >
                    <span className='mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent' />
                    {result}
                  </li>
                ))}
              </ul>
            </FadeIn>

            {/* Technologies */}
            <FadeIn delay={0.3}>
              <h2 className='mt-12 font-display text-2xl font-bold text-midnight'>
                Tecnologías
              </h2>
              <div className='mt-4 flex flex-wrap gap-2'>
                {caseData.technologies.map((tech) => (
                  <Badge key={tech} variant='outline'>
                    {tech}
                  </Badge>
                ))}
              </div>
            </FadeIn>

            {/* CTA */}
            <FadeIn delay={0.4}>
              <Card className='mt-12 bg-midnight-deeper p-8 text-center text-white'>
                <h3 className='font-display text-xl font-bold'>
                  ¿Tienes un reto similar?
                </h3>
                <p className='mt-2 text-gray-300'>
                  Cuéntanos tu caso y exploramos cómo podemos ayudarte.
                </p>
                <Button asChild className='mt-6'>
                  <Link href='/contacto'>Hablemos de tu proyecto</Link>
                </Button>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
