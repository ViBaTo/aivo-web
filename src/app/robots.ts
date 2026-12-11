import { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants'

// AI assistants that search the web or train on it. We want them all:
// appearing in their answers is part of how clients find us.
const AI_BOTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'CCBot'
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // /_next/ must stay open: Google needs the CSS and JS to render pages
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: AI_BOTS, allow: '/', disallow: ['/api/'] }
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url
  }
}
