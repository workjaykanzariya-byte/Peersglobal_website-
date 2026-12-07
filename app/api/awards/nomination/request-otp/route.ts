import { NextResponse } from 'next/server'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const contact = String(body.contact || body.email || '').trim().toLowerCase()

    if (!contact || !contact.includes('@')) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    const payload = {
      contact,
      contact_type: 'email',
      email: contact,
      purpose: 'award_nomination',
    }

    const endpoints = [
      `${UNITY_API_ORIGIN}/api/v1/public/awards/request-otp`,
      `${UNITY_API_ORIGIN}/api/v1/awards/public/verification/request-otp`,
      `${UNITY_API_ORIGIN}/api/v1/leadership/public/verification/nomination/request-otp`,
    ]

    let lastMessage = 'Could not send verification code. Please try again.'
    let lastStatus = 400

    for (const endpoint of endpoints) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          campaign_id: body.campaign_id,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data?.success) {
        return NextResponse.json(data)
      }
      if (res.status !== 404 && res.status !== 405) {
        lastMessage = data?.message || lastMessage
        lastStatus = res.status || 400
        break
      }
    }

    return NextResponse.json({ success: false, message: lastMessage }, { status: lastStatus })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Server error sending verification code.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
