// ============================================
// AIVO by VIBATO - TypeScript Types
// ============================================

import type { ReactNode } from 'react'
import type { IndustryId, SolutionCategoryId } from '@/lib/constants'

// ============================================
// Common Types
// ============================================

export interface LocalizedString {
  es: string
  en: string
}

export interface WithChildren {
  children: ReactNode
}

export interface WithClassName {
  className?: string
}

export interface WithLocale {
  locale: string
}

// ============================================
// Page Props
// ============================================

export interface PageProps {
  params: Promise<{
    locale: string
  }>
}

export interface DynamicPageProps extends PageProps {
  params: Promise<{
    locale: string
    slug: string
  }>
}

// ============================================
// Industry Types
// ============================================

export interface IndustryContent {
  id: IndustryId
  name: LocalizedString
  description: LocalizedString
  painPoints: LocalizedString[]
  useCases: {
    title: LocalizedString
    description: LocalizedString
    metric?: string
  }[]
}

// ============================================
// Solution Types
// ============================================

export interface SolutionContent {
  id: SolutionCategoryId
  name: LocalizedString
  description: LocalizedString
  features: LocalizedString[]
  technologies: string[]
}

// ============================================
// Case Study Types
// ============================================

export interface CaseStudy {
  slug: string
  title: string
  industry: IndustryId
  metric: string
  metricLabel?: string
  image?: string
  excerpt: string
  featured: boolean
  publishedAt: string
  client?: string
  duration?: string
  technologies?: string[]
  content: string
}

// ============================================
// Blog Types
// ============================================

export type BlogCategory = 'cases' | 'trends' | 'guides' | 'industries'

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: BlogCategory
  industry?: IndustryId
  image?: string
  author: string
  publishedAt: string
  updatedAt?: string
  featured: boolean
  tags?: string[]
  content: string
  readingTime: number
}

// ============================================
// Navigation Types
// ============================================

export interface NavItem {
  key: string
  href: string
}

// ============================================
// Form Types
// ============================================

export interface FormFieldProps {
  name: string
  label: string
  error?: string
  required?: boolean
}

export interface SelectOption {
  value: string
  label: string
}

// ============================================
// Animation Types
// ============================================

export type AnimationDirection = 'up' | 'down' | 'left' | 'right'

export interface AnimationProps {
  delay?: number
  duration?: number
  direction?: AnimationDirection
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface ContactFormResponse {
  success: boolean
  message: string
}

export interface NewsletterResponse {
  success: boolean
  message: string
}

// ============================================
// SEO Types
// ============================================

export interface SEOData {
  title: string
  description: string
  image?: string
  noIndex?: boolean
  canonical?: string
}

export interface JsonLdOrganization {
  '@context': 'https://schema.org'
  '@type': 'Organization'
  name: string
  url: string
  logo?: string
  description?: string
  sameAs?: string[]
  contactPoint?: {
    '@type': 'ContactPoint'
    telephone: string
    contactType: string
    availableLanguage: string[]
  }
}

export interface JsonLdService {
  '@context': 'https://schema.org'
  '@type': 'Service'
  name: string
  description: string
  provider: {
    '@type': 'Organization'
    name: string
  }
  serviceType?: string
  areaServed?: string
}
