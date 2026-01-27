import { NextResponse } from 'next/server'
import { contactFormSchema } from '@/lib/validations'
import { SITE_CONFIG } from '@/lib/constants'

// Simple rate limiting
const rateLimitMap = new Map<string, number[]>()
const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute
const MAX_REQUESTS = 3

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const requests = rateLimitMap.get(ip) || []

  // Filter out old requests
  const recentRequests = requests.filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW
  )

  if (recentRequests.length >= MAX_REQUESTS) {
    return true
  }

  recentRequests.push(now)
  rateLimitMap.set(ip, recentRequests)
  return false
}

export async function POST(request: Request) {
  try {
    // Get IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown'

    // Check rate limit
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const body = await request.json()

    // Validate the form data
    const validationResult = contactFormSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid form data',
          details: validationResult.error.errors
        },
        { status: 400 }
      )
    }

    const data = validationResult.data

    // Check honeypot field (should be empty)
    if (data.website && data.website.length > 0) {
      // Silently reject spam but return success to not tip off bots
      return NextResponse.json({ success: true })
    }

    // Here you would typically:
    // 1. Send email notification using Resend
    // 2. Save to database/CRM
    // 3. Send to Slack/Discord notification

    // For now, we'll just log the submission
    console.log('Contact form submission:', {
      name: data.name,
      email: data.email,
      company: data.company,
      industry: data.industry,
      challenge: data.challenge.slice(0, 100) + '...',
      timestamp: new Date().toISOString()
    })

    // TODO: Implement actual email sending with Resend
    // const { Resend } = await import('resend');
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'AIVO <noreply@aivo.es>',
    //   to: [SITE_CONFIG.contact.email],
    //   subject: `Nueva consulta de ${data.name} - ${data.company}`,
    //   html: `...email template...`,
    // });

    return NextResponse.json({
      success: true,
      message: 'Form submitted successfully'
    })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
