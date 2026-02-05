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

interface CategoryConfig {
  id: string
  icon: React.ComponentType<{ className?: string }>
  featureIcons: React.ComponentType<{ className?: string }>[]
  featureKeys: string[]
  technologies: string[]
}

const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    id: 'automation',
    icon: Workflow,
    featureIcons: [Mail, FileText, Cog, Database],
    featureKeys: ['email', 'document', 'workflow', 'data'],
    technologies: ['n8n', 'Make', 'Zapier', 'OpenAI', 'Custom APIs']
  },
  {
    id: 'assistants',
    icon: MessageSquare,
    featureIcons: [Bot, TrendingUp, Brain, Phone],
    featureKeys: ['customer', 'sales', 'knowledge', 'voice'],
    technologies: ['OpenAI', 'Anthropic', 'Langchain', 'RAG', 'Vector DBs']
  },
  {
    id: 'analytics',
    icon: BarChart3,
    featureIcons: [LineChart, TrendingUp, MessageSquare, Search],
    featureKeys: ['bi', 'predictive', 'sentiment', 'market'],
    technologies: ['Python', 'TensorFlow', 'scikit-learn', 'Power BI', 'Tableau']
  },
  {
    id: 'integrations',
    icon: Plug,
    featureIcons: [Link2, Server, RefreshCw, Code],
    featureKeys: ['crm', 'erp', 'legacy', 'api'],
    technologies: ['REST APIs', 'GraphQL', 'Webhooks', 'Salesforce', 'SAP']
  }
]

export function SolutionCategories() {
  const t = useTranslations('solutionsPage')
  const [expandedCategory, setExpandedCategory] = useState<string | null>(
    'automation'
  )

  return (
    <section className='section-padding bg-white'>
      <div className='container-custom'>
        <FadeIn className='text-center'>
          <h2 className='font-display text-3xl font-bold text-black sm:text-4xl'>
            {t('buildingBlocks')}
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-lg text-gray-600'>
            {t('buildingBlocksSubtitle')}
          </p>
        </FadeIn>

        <div className='mt-12 space-y-6'>
          {CATEGORY_CONFIGS.map((category) => {
            const Icon = category.icon
            const isExpanded = expandedCategory === category.id

            return (
              <FadeIn key={category.id}>
                <Card
                  className={cn(
                    'overflow-hidden transition-all duration-300',
                    isExpanded ? 'ring-2 ring-black' : ''
                  )}
                >
                  {/* Header */}
                  <button
                    onClick={() =>
                      setExpandedCategory(isExpanded ? null : category.id)
                    }
                    className='flex w-full items-center gap-4 p-6 text-left'
                  >
                    <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-black'>
                      <Icon className='h-7 w-7 text-white' />
                    </div>
                    <div className='flex-1'>
                      <h3 className='font-display text-xl font-bold text-black'>
                        {t(`categories.${category.id}.title`)}
                      </h3>
                      <p className='mt-1 text-gray-600'>
                        {t(`categories.${category.id}.description`)}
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
                            {category.featureKeys.map((featureKey, index) => {
                              const FeatureIcon = category.featureIcons[index]
                              return (
                                <div
                                  key={featureKey}
                                  className='rounded-lg bg-gray-50 p-4'
                                >
                                  <div className='flex items-start gap-3'>
                                    <FeatureIcon className='mt-0.5 h-5 w-5 shrink-0 text-black' />
                                    <div>
                                      <h4 className='font-semibold text-black'>
                                        {t(`categories.${category.id}.features.${featureKey}.title`)}
                                      </h4>
                                      <p className='mt-1 text-sm text-gray-600'>
                                        {t(`categories.${category.id}.features.${featureKey}.description`)}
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
                              {t('technologies')}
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
