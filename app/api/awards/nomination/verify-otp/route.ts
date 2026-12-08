import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import { getAllMembers } from '@/lib/api/members'
import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

export const dynamic = 'force-dynamic'

function normalizePhotoUrl(rawPhoto: string | null | undefined): string | null {
  if (!rawPhoto || typeof rawPhoto !== 'string') return null
  const trimmed = rawPhoto.trim()
  if (!trimmed || trimmed.includes('unsplash.com')) return null
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed
  }
  const clean = trimmed.replace(/^\//, '')
  if (clean.startsWith('storage/')) return `${UNITY_API_ORIGIN}/${clean}`
  if (clean.startsWith('profile-photos/') || clean.startsWith('avatars/')) {
    return `${UNITY_API_ORIGIN}/storage/${clean}`
  }
  return `${UNITY_API_ORIGIN}/storage/${clean}`
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const verificationId = String(body.verification_id || '').trim()
    const otp = String(body.otp || '').trim()
    const contact = String(body.contact || body.email || '').trim().toLowerCase()

    if ((!contact && !verificationId) || !otp) {
      return NextResponse.json(
        { success: false, message: 'Email and OTP are required.' },
        { status: 400 }
      )
    }

    const endpoints = [
      `${UNITY_API_ORIGIN}/api/v1/public/awards/verify-otp`,
      `${UNITY_API_ORIGIN}/api/v1/awards/public/verification/verify-otp`,
      `${UNITY_API_ORIGIN}/api/v1/leadership/public/verification/nomination/verify-otp`,
    ]

    let verified = false
    let otpProfile: Record<string, unknown> | null = null
    let lastMessage = 'Invalid or expired verification code. Please check and try again.'
    let lastStatus = 400

    for (const endpoint of endpoints) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          verification_id: verificationId,
          otp,
          email: contact,
          contact,
          contact_type: 'email',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data?.success) {
        verified = true
        const p = data?.data?.profile || data?.profile
        const isExisting = Boolean(
          data?.data?.existing_user ??
            data?.data?.is_existing_member ??
            data?.existing_user ??
            data?.is_existing_member ??
            (p && (p.full_name || p.name))
        )
        if (isExisting && p && typeof p === 'object') {
          const photo = normalizePhotoUrl(p.profile_picture_url || p.photo_url || p.profile_photo_url || p.photo)
          const cityState = String(p.city_state || '').trim()
          const [cityPart, statePart] = cityState.split(',').map((s: string) => s.trim())
          otpProfile = {
            user_id: p.user_id || p.id || null,
            full_name: p.full_name || p.name || '',
            email: p.email || contact,
            mobile: p.whatsapp_mobile || p.mobile || p.phone || '',
            company_name: p.business_name || p.company_name || p.company || '',
            city: p.city || cityPart || '',
            state: p.state || statePart || '',
            country: p.country || 'India',
            district: p.district || '',
            photo_url: photo,
            profile_photo_url: photo,
            business_logo_url: p.business_logo_url || null,
          }
        }
        break
      }
      if (res.status !== 404 && res.status !== 405) {
        lastMessage = data?.message || lastMessage
        lastStatus = res.status || 400
        break
      }
    }

    if (!verified) {
      return NextResponse.json(
        { success: false, verified: false, message: lastMessage },
        { status: lastStatus }
      )
    }

    let profile: Record<string, unknown> | null = otpProfile

    if (contact && !profile) {
      const checkOrigins = Array.from(new Set([UNITY_API_ORIGIN, 'https://unity.peersglobal.com']))
      for (const origin of checkOrigins) {
        if (profile) break
        try {
          const liveRes = await fetch(`${origin}/api/v1/leadership/public/check-member`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ email: contact }),
          cache: 'no-store',
        })
        if (liveRes.ok) {
          const liveJson = await liveRes.json()
          const raw = liveJson?.profile || liveJson?.data
          const memberEmail = raw?.email ? String(raw.email).trim().toLowerCase() : ''
          if (raw && (liveJson.exists || raw.full_name || raw.name) && (!memberEmail || memberEmail === contact)) {
            const photo = normalizePhotoUrl(raw.photo_url || raw.profile_photo_url || raw.photo)
            profile = {
              user_id: raw.user_id || raw.id || null,
              full_name: raw.full_name || raw.fullName || raw.name || '',
              email: raw.email || contact,
              mobile: raw.mobile || raw.phone || '',
              company_name: raw.company_name || raw.company || '',
              city: raw.city || '',
              state: raw.state || '',
              country: raw.country || 'India',
              district: raw.district || '',
              photo_url: photo,
              profile_photo_url: photo,
            }
          }
        }
        } catch (err) {
          console.warn('[awards/verify-otp] member lookup skipped:', err)
        }
      }

      if (!profile) {
        try {
          const members = await getAllMembers()
          const matched = members.find(
            (m) => m.email && m.email.trim().toLowerCase() === contact
          )
          if (matched) {
            const photo = normalizePhotoUrl(matched.profile_photo_url || matched.profile_image_url || matched.photo)
            const fullName =
              matched.name ||
              matched.display_name ||
              [matched.first_name, matched.last_name].filter(Boolean).join(' ').trim()
            profile = {
              user_id: matched.id || null,
              full_name: fullName,
              email: matched.email || contact,
              mobile: matched.mobile || matched.phone || '',
              company_name: matched.company_name || matched.company || '',
              city: matched.city || matched.city_name || '',
              state: '',
              country: 'India',
              district: '',
              photo_url: photo,
              profile_photo_url: photo,
            }
          }
        } catch (err) {
          console.warn('[awards/verify-otp] members directory lookup skipped:', err)
        }
      }

      if (!profile) {
        try {
          const db = await pool.query(
            `SELECT id, email, phone, first_name, last_name, display_name, company_name, profile_photo_url, city, state, country
             FROM public.users
             WHERE LOWER(email) = $1
             LIMIT 1`,
            [contact]
          )
          const user = db.rows[0]
          if (user) {
            const photo = normalizePhotoUrl(user.profile_photo_url)
            const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ').trim() || user.display_name || ''
            profile = {
              user_id: user.id,
              full_name: fullName,
              email: user.email || contact,
              mobile: user.phone || '',
              company_name: user.company_name || '',
              city: user.city || '',
              state: user.state || '',
              country: user.country || 'India',
              district: '',
              photo_url: photo,
              profile_photo_url: photo,
            }
          }
        } catch (err) {
          console.warn('[awards/verify-otp] database lookup skipped:', err)
        }
      }
    }

    if (profile) {
      return NextResponse.json({
        success: true,
        verified: true,
        is_existing_member: true,
        message: 'Identity verified successfully. Member profile loaded.',
        profile,
      })
    }

    return NextResponse.json({
      success: true,
      verified: true,
      is_existing_member: false,
      message: "You're not yet in Peers Global. Continue as a new nominee.",
      profile: null,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Verification failed.'
    return NextResponse.json({ success: false, message }, { status: 500 })
  }
}
