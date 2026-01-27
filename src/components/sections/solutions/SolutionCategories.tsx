'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'motion/react'
import {
  Workflow,
  MessageSquare,
  BarChart3,
  Plug,
  Mail,
  FileText,
  Cog,
  Database,
  Bot,
  Phone,
  Brain,
  LineChart,
  TrendingUp,
  Search,
  Link2,
  Server,
  RefreshCw,
  Code
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations'
import { cn } from '@/lib/utils'

interface SolutionCategory {
  id: string
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  features: {
    icon: React.ComponentType<{ className?: string }>
    title: string
    description: string
  }[]
  technologies: string[]
}

const SOLUTION_CATEGORIES: SolutionCategory[] = [
  {
    id: 'automation',
    icon: Workflow,
    title: 'Automatización Inteligente',
    description:
      'Elimina tareas repetitivas y libera a tu equipo para lo que realmente importa.',
    features: [
      {
        icon: Mail,
        title: 'Email & Communication',
        description:
          'Automatiza respuestas, clasificación y seguimiento de comunicaciones.'
      },
      {
        icon: FileText,
        title: 'Document Processing',
        description: 'Extrae, procesa y genera documentos automáticamente.'
      },
      {
        icon: Cog,
        title: 'Workflow Automation',
        description:
          'Conecta sistemas y automatiza procesos de negocio complejos.'
      },
      {
        icon: Database,
        title: 'Data Entry & Migration',
        description:
          'Automatiza la entrada de datos y migración entre sistemas.'
      }
    ],
    technologies: ['n8n', 'Make', 'Zapier', 'OpenAI', 'Custom APIs']
  },
  {
    id: 'assistants',
    icon: MessageSquare,
    title: 'Asistentes de IA',
    description: 'Chatbots y asistentes que entienden, aprenden y resuelven.',
    features: [
      {
        icon: Bot,
        title: 'Customer Service Bots',
        description:
          'Atención 24/7 que resuelve dudas y escala cuando es necesario.'
      },
      {
        icon: TrendingUp,
        title: 'Sales Assistants',
        description:
          'Asistentes que cualifican leads y guían hacia la conversión.'
      },
      {
        icon: Brain,
        title: 'Knowledge Bots',
        description: 'Acceso instantáneo a toda la información de tu empresa.'
      },
      {
        icon: Phone,
        title: 'Voice Assistants',
        description: 'Asistentes de voz para automatizar llamadas y consultas.'
      }
    ],
    technologies: ['OpenAI', 'Anthropic', 'Langchain', 'RAG', 'Vector DBs']
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Análisis & Insights',
    description:
      'Convierte tus datos en decisiones con inteligencia predictiva.',
    features: [
      {
        icon: LineChart,
        title: 'Business Intelligence',
        description: 'Dashboards inteligentes que revelan lo que importa.'
      },
      {
        icon: TrendingUp,
        title: 'Predictive Analytics',
        description: 'Anticipa tendencias, demanda y comportamientos.'
      },
      {
        icon: MessageSquare,
        title: 'Sentiment Analysis',
        description: 'Entiende qué piensan tus clientes y por qué.'
      },
      {
        icon: Search,
        title: 'Market Research',
        description: 'Automatiza la investigación de mercado y competencia.'
      }
    ],
    technologies: [
      'Python',
      'TensorFlow',
      'scikit-learn',
      'Power BI',
      'Tableau'
    ]
  },
  {
    id: 'integrations',
    icon: Plug,
    title: 'Integraciones & Plataformas',
    description: 'Conecta tus sistemas y moderniza tu infraestructura.',
    features: [
      {
        icon: Link2,
        title: 'CRM Enhancements',
        description: 'Potencia tu CRM con IA para mejor gestión de clientes.'
      },
      {
        icon: Server,
        title: 'ERP Integrations',
        description: 'Conecta e inteligencia tu sistema ERP.'
      },
      {
        icon: RefreshCw,
        title: 'Legacy Modernization',
        description: 'Actualiza sistemas legacy sin reemplazarlos.'
      },
      {
        icon: Code,
        title: 'API Development',
        description: 'APIs robustas para conectar cualquier sistema.'
      }
    ],
    technologies: ['REST APIs', 'GraphQL', 'Webhooks', 'Salesforce', 'SAP']
  }
]

export function SolutionCategories() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    'automation'
  )

  return (
    <section className='section-padding bg-white'>
      <div className='container-custom'>
        <FadeIn className='text-center'>
          <h2 className='font-display text-3xl font-bold text-midnight sm:text-4xl'>
            Building Blocks
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-lg text-gray-600'>
            Combinamos estas capacidades para crear tu solución perfecta
          </p>
        </FadeIn>

        <div className='mt-12 space-y-6'>
          {SOLUTION_CATEGORIES.map((category) => {
            const Icon = category.icon
            const isExpanded = expandedCategory === category.id

            return (
              <FadeIn key={category.id}>
                <Card
                  className={cn(
                    'overflow-hidden transition-all duration-300',
                    isExpanded ? 'ring-2 ring-accent' : ''
                  )}
                >
                  {/* Header */}
                  <button
                    onClick={() =>
                      setExpandedCategory(isExpanded ? null : category.id)
                    }
                    className='flex w-full items-center gap-4 p-6 text-left'
                  >
                    <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-midnight'>
                      <Icon className='h-7 w-7 text-accent' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='font-display text-xl font-bold text-midnight'>
                        {category.title}
                      </h3>
                      <p className='mt-1 text-gray-600'>
                        {category.description}
                      </p>
                    </div>
                    <div
                      className={cn(
                        'text-2xl text-gray-400 transition-transform',
                        isExpanded ? 'rotate-45' : ''
                      )}
                    >
                      +
                    </div>
                  </button>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className='border-t border-gray-100 p-6'>
                          {/* Features grid */}
                          <div className='grid gap-4 sm:grid-cols-2'>
                            {category.features.map((feature) => {
                              const FeatureIcon = feature.icon
                              return (
                                <div
                                  key={feature.title}
                                  className='rounded-lg bg-gray-50 p-4'
                                >
                                  <div className='flex items-start gap-3'>
                                    <FeatureIcon className='mt-0.5 h-5 w-5 shrink-0 text-accent' />
                                    <div>
                                      <h4 className='font-semibold text-midnight'>
                                        {feature.title}
                                      </h4>
                                      <p className='mt-1 text-sm text-gray-600'>
                                        {feature.description}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )
                            })}
                          </div>

                          {/* Technologies */}
                          <div className='mt-6'>
                            <p className='text-xs font-semibold uppercase tracking-wider text-gray-500'>
                              Tecnologías
                            </p>
                            <div className='mt-2 flex flex-wrap gap-2'>
                              {category.technologies.map((tech) => (
                                <Badge key={tech} variant='outline'>
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
