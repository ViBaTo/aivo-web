import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { leadSchema } from '@/lib/validations'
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
    const validationResult = leadSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid form data' },
        { status: 400 }
      )
    }

    const data = validationResult.data

    // Honeypot: silently accept so bots are not tipped off
    if (data.website && data.website.length > 0) {
      return NextResponse.json({ success: true })
    }

    // Never report success unless the lead was actually delivered.
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('Lead NOT delivered: RESEND_API_KEY is not set', {
        company: data.company,
        timestamp: new Date().toISOString()
      })
      return NextResponse.json(
        { success: false, error: 'Lead delivery is not configured' },
        { status: 503 }
      )
    }

    const isEmail = data.contact.includes('@')
    const lines = [
      `Nombre: ${data.name}`,
      `Empresa: ${data.company}`,
      `Contacto: ${data.contact}`,
      data.estimate ? `Cálculo en la web: ${data.estimate} al año` : '',
      data.challenge ? `\nProceso que más horas le quita:\n${data.challenge}` : '',
      `\nIdioma: ${data.locale ?? 'es'}`
    ].filter(Boolean)

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM ?? 'AIVO Web <web@vibato.io>',
      to: [process.env.LEADS_TO ?? SITE_CONFIG.contact.leadsTo],
      replyTo: isEmail ? data.contact : undefined,
      subject: `Nuevo lead web: ${data.company} (${data.name})`,
      text: lines.join('\n')
    })

    if (error) {
      console.error('Lead NOT delivered: Resend error', error)
      return NextResponse.json(
        { success: false, error: 'Lead delivery failed' },
        { status: 502 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
