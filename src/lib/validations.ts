import { z } from 'zod'
import {
  INDUSTRIES,
  COMPANY_SIZES,
  AI_EXPERIENCE_OPTIONS,
  BUDGET_OPTIONS,
  REFERRAL_SOURCES
} from './constants'

// ============================================
// Contact Form Schema
// ============================================

export const contactFormSchema = z.object({
  // Required fields
  name: z
    .string()
    .min(2, 'validation.name_min')
    .max(100, 'validation.name_max'),

  email: z.string().email('validation.email_invalid'),

  company: z
    .string()
    .min(2, 'validation.company_min')
    .max(100, 'validation.company_max'),

  industry: z
    .string()
    .refine(
      (val) => INDUSTRIES.some((ind) => ind.id === val),
      'validation.industry_invalid'
    ),

  companySize: z
    .string()
    .refine(
      (val) => COMPANY_SIZES.some((size) => size.value === val),
      'validation.company_size_invalid'
    ),

  challenge: z
    .string()
    .min(20, 'validation.challenge_min')
    .max(2000, 'validation.challenge_max'),

  // Optional fields
  phone: z
    .string()
    .max(20, 'validation.phone_max')
    .optional()
    .or(z.literal('')),

  role: z.string().max(100, 'validation.role_max').optional().or(z.literal('')),

  aiExperience: z
    .string()
    .refine(
      (val) => !val || AI_EXPERIENCE_OPTIONS.some((opt) => opt.value === val),
      'validation.ai_experience_invalid'
    )
    .optional()
    .or(z.literal('')),

  budgetAssigned: z
    .string()
    .refine(
      (val) => !val || BUDGET_OPTIONS.some((opt) => opt.value === val),
      'validation.budget_invalid'
    )
    .optional()
    .or(z.literal('')),

  referralSource: z
    .string()
    .refine(
      (val) => !val || REFERRAL_SOURCES.some((src) => src.value === val),
      'validation.referral_invalid'
    )
    .optional()
    .or(z.literal('')),

  // Honeypot field (should be empty)
  website: z.string().max(0).optional(),

  // Consent
  privacyConsent: z
    .boolean()
    .refine((val) => val === true, 'validation.privacy_required')
})

export type ContactFormData = z.infer<typeof contactFormSchema>

// ============================================
// Lead Schema (short form used across the site)
// ============================================

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^\+?[\d\s().-]{9,20}$/

export const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(100),
  // One field: an email address or a phone number
  contact: z
    .string()
    .trim()
    .max(120)
    .refine((v) => EMAIL_RE.test(v) || PHONE_RE.test(v)),
  challenge: z.string().trim().max(2000).optional().or(z.literal('')),
  estimate: z.string().max(80).optional().or(z.literal('')),
  locale: z.string().max(5).optional(),
  // Honeypot field (should be empty)
  website: z.string().max(0).optional(),
  privacyConsent: z.boolean().refine((val) => val === true)
})

export type LeadData = z.infer<typeof leadSchema>

// ============================================
// Newsletter Schema
// ============================================

export const newsletterSchema = z.object({
  email: z.string().email('validation.email_invalid'),

  privacyConsent: z
    .boolean()
    .refine((val) => val === true, 'validation.privacy_required')
})

export type NewsletterFormData = z.infer<typeof newsletterSchema>

// ============================================
// Case Study Frontmatter Schema
// ============================================

export const caseStudyFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  industry: z.string(),
  metric: z.string(),
  metricLabel: z.string().optional(),
  image: z.string().optional(),
  excerpt: z.string(),
  featured: z.boolean().optional().default(false),
  publishedAt: z.string(),
  client: z.string().optional(),
  duration: z.string().optional(),
  technologies: z.array(z.string()).optional()
})

export type CaseStudyFrontmatter = z.infer<typeof caseStudyFrontmatterSchema>

// ============================================
// Blog Post Frontmatter Schema
// ============================================

export const blogPostFrontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  category: z.enum(['cases', 'trends', 'guides', 'industries']),
  industry: z.string().optional(),
  image: z.string().optional(),
  author: z.string().optional().default('AIVO Team'),
  publishedAt: z.string(),
  updatedAt: z.string().optional(),
  featured: z.boolean().optional().default(false),
  tags: z.array(z.string()).optional()
})

export type BlogPostFrontmatter = z.infer<typeof blogPostFrontmatterSchema>
