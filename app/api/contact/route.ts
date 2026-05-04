import { NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  intent: z.string(),
  name: z.string().min(2),
  company: z.string().min(2),
  role: z.string().optional(),
  country: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  estimatedMW: z.string().optional(),
  targetDate: z.string().optional(),
  workload: z.string().optional(),
  message: z.string().min(20),
  honeypot: z.string().max(0),
})

function generateReference() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `DD-${date}-${rand}`
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = schema.parse(body)

    if (data.honeypot) {
      return NextResponse.json({ error: 'Bot detected' }, { status: 400 })
    }

    const reference = generateReference()

    // TODO: Wire up to CRM. Recommended next steps:
    //   - Slack channel: post to #leads via incoming webhook (env: SLACK_LEADS_WEBHOOK)
    //   - HubSpot or Salesforce: create lead via API (env: HUBSPOT_API_KEY / SF_API_KEY)
    //   - Email: route to intent-specific distro list (sales@, hyperscale@, sovereign@, press@, careers@)
    //   - Audit log: append to S3-compatible object store for compliance
    // For now we log to server console and return a reference so the form has a clean success state.

    console.log('[contact]', reference, JSON.stringify(data, null, 2))

    return NextResponse.json({ ok: true, reference })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', issues: error.issues }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
