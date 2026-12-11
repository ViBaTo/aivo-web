import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
  // Enable React strict mode for better development experience
  reactStrictMode: true,

  // Image optimization configuration
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.unsplash.com'
      }
    ]
  },

  // Old sample case pages now live in /casos (except real cases)
  async redirects() {
    return [
      {
        // Real case pages are kept; old sample slugs go to /casos
        source: '/:locale(es|en)/casos/:slug((?!omio-atelier$)[^/]+)',
        destination: '/:locale/casos',
        permanent: true
      },
      {
        source: '/:locale(es|en)/industrias/:slug',
        destination: '/:locale/soluciones',
        permanent: true
      }
    ]
  },

  // Experimental features
  experimental: {
    // Enable optimized package imports
    optimizePackageImports: ['lucide-react', 'motion']
  }
}

export default withNextIntl(nextConfig)
