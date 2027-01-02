import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const REGISTRATION_ORIGINS = [
  'https://devunity.peersglobal.com',
  'https://dev.unity.peersglobal.com',
  'https://unity.peersglobal.com',
]

export async function POST(req: Request) {
  try {
    const incomingFormData = await req.formData()

    for (const origin of REGISTRATION_ORIGINS) {
      try {
        const res = await fetch(`${origin}/api/v1/public/peer-registrations`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: incomingFormData,
          cache: 'no-store',
        })

        // If this host doesn't have the route yet, try the next origin
        if (res.status === 404) {
          continue
        }

        const json = await res.json().catch(() => ({}))
        return NextResponse.json(json, { status: res.status })
      } catch {
        // Network/DNS error on this origin, try next origin
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: 'Could not reach the registration service right now. Please try again.',
      },
      { status: 502 }
    )
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid form submission.' },
      { status: 400 }
    )
  }
}
