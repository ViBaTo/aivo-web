// ============================================
// AIVO by VIBATO - Site Configuration
// ============================================

export const SITE_CONFIG = {
  name: 'AIVO',
  // Name used for search engines and AI assistants: the domain is vibato.ai
  brand: 'AIVO by VIBATO',
  tagline: 'Inteligencia Artificial. Diseñada para ti.',
  description:
    'AIVO es la rama bespoke de VIBATO. Proyectos de IA a medida para empresas que quieren liderar su sector. Automatización inteligente, asistentes de IA y análisis predictivo.',
  url: 'https://vibato.ai',
  locale: 'es',

  contact: {
    email: 'hola@vibato.ai',
    // Inbox that receives the contact form leads
    leadsTo: 'vicente@vibato.ai',
    phone: '+34 XXX XXX XXX',
    whatsapp: '+34XXXXXXXXX',
    booking: 'https://cal.com/vibato/discovery-call',
    linkedin: 'https://linkedin.com/company/vibato'
  },

  location: {
    address: 'Poeta Querol 7',
    postalCode: '46002',
    city: 'Valencia',
    country: 'España',
    timezone: 'Europe/Madrid',
    mapsUrl: 'https://maps.google.com/?q=Poeta+Querol+7,+46002+Valencia,+España'
  },

  legal: {
    company: 'VIBATO SL',
    cif: 'BXXXXXXXX',
    address: 'Poeta Querol 7, 46002 Valencia, España'
  },

  social: {
    linkedin: 'https://linkedin.com/company/vibato',
    twitter: ''
  },

  analytics: {
    googleAnalyticsId: '',
    plausibleDomain: 'vibato.ai'
  }
} as const

// ============================================
// Navigation
// ============================================

export const NAV_ITEMS = [
  { key: 'solutions', href: '/soluciones' },
  { key: 'cases', href: '/casos' },
  { key: 'process', href: '/proceso' },
  { key: 'about', href: '/nosotros' }
] as const

// ============================================
// Industries
// ============================================

export type IndustryId =
  | 'industrial'
  | 'architecture'
  | 'logistics'

export interface Industry {
  id: IndustryId
  slug: string
  icon: string
  color: string
}

export const INDUSTRIES: Industry[] = [
  {
    id: 'industrial',
    slug: 'industrial',
    icon: 'Factory',
    color: '#6366f1'
  },
  {
    id: 'architecture',
    slug: 'arquitectura',
    icon: 'Ruler',
    color: '#f59e0b'
  },
  {
    id: 'logistics',
    slug: 'logistica',
    icon: 'Truck',
    color: '#14b8a6'
  }
]

// ============================================
// Solutions
// ============================================

export type SolutionCategoryId =
  | 'automation'
  | 'assistants'
  | 'analytics'
  | 'integrations'

export interface SolutionCategory {
  id: SolutionCategoryId
  icon: string
}

export const SOLUTION_CATEGORIES: SolutionCategory[] = [
  {
    id: 'automation',
    icon: 'Workflow'
  },
  {
    id: 'assistants',
    icon: 'MessageSquare'
  },
  {
    id: 'analytics',
    icon: 'BarChart3'
  },
  {
    id: 'integrations',
    icon: 'Plug'
  }
]

// ============================================
// Process Steps
// ============================================

export const PROCESS_STEPS = [
  {
    id: 'discovery',
    week: '1',
    icon: 'Search'
  },
  {
    id: 'design',
    week: '2-3',
    icon: 'PenTool'
  },
  {
    id: 'development',
    week: '4-8',
    icon: 'Code'
  },
  {
    id: 'launch',
    week: '9',
    icon: 'Rocket'
  },
  {
    id: 'evolution',
    week: 'ongoing',
    icon: 'TrendingUp'
  }
] as const

// ============================================
// Company Sizes (for contact form)
// ============================================

export const COMPANY_SIZES = [
  { value: '1-10', labelKey: 'size_1_10' },
  { value: '11-50', labelKey: 'size_11_50' },
  { value: '51-200', labelKey: 'size_51_200' },
  { value: '200+', labelKey: 'size_200_plus' }
] as const

// ============================================
// AI Experience Options (for contact form)
// ============================================

export const AI_EXPERIENCE_OPTIONS = [
  { value: 'yes', labelKey: 'ai_exp_yes' },
  { value: 'no', labelKey: 'ai_exp_no' },
  { value: 'starting', labelKey: 'ai_exp_starting' }
] as const

// ============================================
// Budget Options (for contact form)
// ============================================

export const BUDGET_OPTIONS = [
  { value: 'yes', labelKey: 'budget_yes' },
  { value: 'in_process', labelKey: 'budget_in_process' },
  { value: 'no', labelKey: 'budget_no' }
] as const

// ============================================
// How Did You Find Us (for contact form)
// ============================================

export const REFERRAL_SOURCES = [
  { value: 'google', labelKey: 'referral_google' },
  { value: 'linkedin', labelKey: 'referral_linkedin' },
  { value: 'referral', labelKey: 'referral_referral' },
  { value: 'event', labelKey: 'referral_event' },
  { value: 'other', labelKey: 'referral_other' }
] as const
