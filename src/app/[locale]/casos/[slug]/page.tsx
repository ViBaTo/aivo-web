import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { ArrowLeft } from 'lucide-react'
import { Link } from '@/i18n/routing'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { FadeIn } from '@/components/animations'
import { FinalCTA } from '@/components/sections/home/FinalCTA'

const CAPABILITIES_DATA: Record<
  string,
  {
    titleEs: string
    titleEn: string
    industry: string
    industryLabelEs: string
    industryLabelEn: string
    descriptionEs: string
    descriptionEn: string
    whatWeBuildEs: string[]
    whatWeBuildEn: string[]
    technologies: string[]
  }
> = {
  'documentacion-tecnica-ia': {
    titleEs: 'Documentación técnica con IA',
    titleEn: 'AI-Powered Technical Documentation',
    industry: 'industrial',
    industryLabelEs: 'Industrial',
    industryLabelEn: 'Industrial',
    descriptionEs:
      'Diseñamos sistemas que generan fichas técnicas, manuales y documentación de producto de forma automática a partir de planos CAD, PDFs y bases de datos existentes. Ideal para fabricantes que gestionan catálogos extensos y necesitan mantener la documentación actualizada sin invertir cientos de horas manuales.',
    descriptionEn:
      'We design systems that automatically generate technical sheets, manuals and product documentation from CAD drawings, PDFs and existing databases. Ideal for manufacturers managing extensive catalogs who need to keep documentation updated without investing hundreds of manual hours.',
    whatWeBuildEs: [
      'Extracción inteligente de datos desde planos CAD y PDFs técnicos',
      'Generación automática de fichas de producto multiidioma',
      'Integración con ERPs y sistemas de gestión documental existentes',
      'Pipelines de actualización automática cuando cambian los datos de origen'
    ],
    whatWeBuildEn: [
      'Intelligent data extraction from CAD drawings and technical PDFs',
      'Automatic generation of multi-language product sheets',
      'Integration with existing ERPs and document management systems',
      'Auto-update pipelines when source data changes'
    ],
    technologies: ['OpenAI GPT-4', 'Python', 'n8n', 'PostgreSQL', 'Langchain']
  },
  'automatizacion-proyectos-arquitectura': {
    titleEs: 'Automatización de proyectos de arquitectura',
    titleEn: 'Architecture Project Automation',
    industry: 'architecture',
    industryLabelEs: 'Arquitectura y Diseño',
    industryLabelEn: 'Architecture & Design',
    descriptionEs:
      'Construimos herramientas de IA para estudios de arquitectura y diseño que automatizan la gestión documental, el seguimiento de obra y la generación de memorias técnicas. Reducimos el tiempo administrativo para que los profesionales se centren en diseñar.',
    descriptionEn:
      'We build AI tools for architecture and design studios that automate document management, construction tracking and technical report generation. We reduce administrative time so professionals can focus on designing.',
    whatWeBuildEs: [
      'Generación automática de memorias técnicas y pliegos de condiciones',
      'Seguimiento inteligente de hitos y plazos de obra',
      'Asistentes de documentación que organizan y clasifican planos',
      'Sistemas de alertas y notificaciones para cumplimiento normativo'
    ],
    whatWeBuildEn: [
      'Automatic generation of technical reports and specifications',
      'Intelligent tracking of milestones and construction deadlines',
      'Documentation assistants that organize and classify drawings',
      'Alert and notification systems for regulatory compliance'
    ],
    technologies: ['OpenAI', 'Python', 'Make', 'PostgreSQL', 'Next.js']
  },
  'optimizacion-logistica-ia': {
    titleEs: 'Optimización logística con IA',
    titleEn: 'AI Logistics Optimization',
    industry: 'logistics',
    industryLabelEs: 'Logística',
    industryLabelEn: 'Logistics',
    descriptionEs:
      'Desarrollamos soluciones de IA para empresas de logística y distribución que optimizan rutas, gestionan inventarios de forma predictiva y automatizan la planificación de almacén. El objetivo: mover más, con menos recursos y cero sorpresas.',
    descriptionEn:
      'We develop AI solutions for logistics and distribution companies that optimize routes, manage inventories predictively and automate warehouse planning. The goal: move more, with fewer resources and zero surprises.',
    whatWeBuildEs: [
      'Algoritmos de optimización de rutas en tiempo real',
      'Predicción de demanda para planificación de inventario',
      'Automatización de la asignación de recursos en almacén',
      'Dashboards inteligentes con visibilidad end-to-end de la cadena'
    ],
    whatWeBuildEn: [
      'Real-time route optimization algorithms',
      'Demand forecasting for inventory planning',
      'Automated warehouse resource allocation',
      'Intelligent dashboards with end-to-end supply chain visibility'
    ],
    technologies: ['Python', 'TensorFlow', 'Azure', 'PostgreSQL', 'Power BI']
  }
}

interface CasePageProps {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({
  params
}: CasePageProps): Promise<Metadata> {
  const { slug, locale } = await params
  const caseData = CAPABILITIES_DATA[slug]

  if (!caseData) {
    return { title: 'Not found' }
  }

  const title = locale === 'es' ? caseData.titleEs : caseData.titleEn
  const description = locale === 'es' ? caseData.descriptionEs : caseData.descriptionEn

  return {
    title: `${title} | AIVO`,
    description: description.slice(0, 160)
  }
}

export async function generateStaticParams() {
  return Object.keys(CAPABILITIES_DATA).map((slug) => ({ slug }))
}

export default async function CasePage({ params }: CasePageProps) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const caseData = CAPABILITIES_DATA[slug]

  if (!caseData) {
    notFound()
  }

  const isEs = locale === 'es'
  const title = isEs ? caseData.titleEs : caseData.titleEn
  const industryLabel = isEs ? caseData.industryLabelEs : caseData.industryLabelEn
  const description = isEs ? caseData.descriptionEs : caseData.descriptionEn
  const whatWeBuild = isEs ? caseData.whatWeBuildEs : caseData.whatWeBuildEn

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
              {isEs ? 'Volver' : 'Back'}
            </Link>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Badge variant='accent' className='mb-4'>
              {industryLabel}
            </Badge>
            <h1 className='font-display text-4xl font-bold text-white sm:text-5xl'>
              {title}
            </h1>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className='section-padding bg-white'>
        <div className='container-custom'>
          <div className='mx-auto max-w-3xl'>
            {/* Description */}
            <FadeIn>
              <p className='text-lg leading-relaxed text-gray-600'>
                {description}
              </p>
            </FadeIn>

            {/* What we build */}
            <FadeIn delay={0.1}>
              <h2 className='mt-12 font-display text-2xl font-bold text-black'>
                {isEs ? 'Lo que construimos' : 'What we build'}
              </h2>
              <ul className='mt-4 space-y-3'>
                {whatWeBuild.map((item, index) => (
                  <li
                    key={index}
                    className='flex items-start gap-3 text-lg text-gray-600'
                  >
                    <span className='mt-1.5 h-2 w-2 shrink-0 rounded-full bg-black' />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>

            {/* Technologies */}
            <FadeIn delay={0.2}>
              <h2 className='mt-12 font-display text-2xl font-bold text-black'>
                {isEs ? 'Tecnologías' : 'Technologies'}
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
            <FadeIn delay={0.3}>
              <Card className='mt-12 bg-midnight-deeper p-8 text-center text-white'>
                <h3 className='font-display text-xl font-bold'>
                  {isEs
                    ? '¿Tienes un proyecto similar?'
                    : 'Have a similar project?'}
                </h3>
                <p className='mt-2 text-gray-300'>
                  {isEs
                    ? 'Cuéntanos tu caso y exploramos cómo podemos ayudarte.'
                    : 'Tell us about your case and let\'s explore how we can help.'}
                </p>
                <Button asChild className='mt-6'>
                  <Link href='/contacto'>
                    {isEs ? 'Hablemos de tu proyecto' : 'Let\'s talk about your project'}
                  </Link>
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
