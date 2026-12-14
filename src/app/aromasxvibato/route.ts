import { aromasXVibatoHtml } from '@/content/clients/aromasxvibato'

// Private client page: self-contained HTML, no site header or footer,
// kept out of search engines.
export const dynamic = 'force-static'

export function GET() {
  return new Response(aromasXVibatoHtml, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Cache-Control': 'public, max-age=0, must-revalidate'
    }
  })
}
