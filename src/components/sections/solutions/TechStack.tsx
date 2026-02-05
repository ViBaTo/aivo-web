'use client'

import { useTranslations } from 'next-intl'
import { FadeIn } from '@/components/animations'

// Tech stack with local SVGs (fallback) or Simple Icons CDN
const TECH_STACK = [
  {
    name: 'OpenAI',
    category: 'AI',
    icon: 'openai',
    color: '412991',
    local: true
  },
  { name: 'Anthropic', category: 'AI', icon: 'anthropic', color: '191919' },
  {
    name: 'Azure AI',
    category: 'AI',
    icon: 'azure',
    color: '0078D4',
    local: true
  },
  {
    name: 'Langchain',
    category: 'Framework',
    icon: 'langchain',
    color: '1C3C3C'
  },
  { name: 'n8n', category: 'Automation', icon: 'n8n', color: 'EA4B71' },
  { name: 'Make', category: 'Automation', icon: 'make', color: '6D00CC' },
  { name: 'Python', category: 'Language', icon: 'python', color: '3776AB' },
  {
    name: 'TypeScript',
    category: 'Language',
    icon: 'typescript',
    color: '3178C6'
  },
  {
    name: 'Next.js',
    category: 'Framework',
    icon: 'nextdotjs',
    color: '000000'
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    icon: 'postgresql',
    color: '4169E1'
  },
  {
    name: 'Pinecone',
    category: 'Vector DB',
    icon: 'pinecone',
    color: '000000',
    local: true
  },
  { name: 'Vercel', category: 'Platform', icon: 'vercel', color: '000000' }
]

// Helper to get icon URL
const getIconUrl = (tech: (typeof TECH_STACK)[number]) => {
  if (tech.local) {
    return `/tech/${tech.icon}.svg`
  }
  return `https://cdn.simpleicons.org/${tech.icon}/${tech.color}`
}

export function TechStack() {
  const t = useTranslations('solutionsPage')

  return (
    <section className='section-padding bg-gray-50'>
      <div className='container-custom'>
        <FadeIn className='text-center'>
          <h2 className='font-display text-3xl font-bold text-black sm:text-4xl'>
            {t('techStackTitle')}
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-lg text-gray-600'>
            {t('techStackSubtitle')}
          </p>
        </FadeIn>

        {/* Tech grid */}
        <FadeIn delay={0.2}>
          <div className='mt-12 grid grid-cols-3 gap-6 sm:grid-cols-4 md:grid-cols-6'>
            {TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className='group flex flex-col items-center justify-center rounded-xl bg-white p-6 shadow-subtle transition-all hover:shadow-medium'
              >
                <div className='flex h-12 w-12 items-center justify-center'>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getIconUrl(tech)}
                    alt={`${tech.name} logo`}
                    width={40}
                    height={40}
                    className='h-10 w-10 object-contain opacity-70 transition-opacity group-hover:opacity-100'
                    loading='lazy'
                  />
                </div>
                <span className='mt-3 text-center text-sm font-medium text-gray-700'>
                  {tech.name}
                </span>
                <span className='mt-1 text-xs text-gray-400'>
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
