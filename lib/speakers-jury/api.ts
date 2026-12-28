import { UNITY_API_ORIGIN } from '@/lib/config/unity-api'

const PRODUCTION_API_ORIGIN = 'https://unity.peersglobal.com'

function getApiOrigins(): string[] {
  const configured = UNITY_API_ORIGIN
  const isDeadOrDefault =
    !configured ||
    configured === 'https://unity.peersglobal.com' ||
    configured === 'https://dev.unity.peersglobal.com'
  const list = isDeadOrDefault
    ? [PRODUCTION_API_ORIGIN, configured]
    : [configured, PRODUCTION_API_ORIGIN]
  return Array.from(new Set(list.filter(Boolean)))
}

export interface SpeakerJuryMember {
  id: string
  name: string
  organization: string | null
  designation: string | null
  portrait_url: string | null
  topic?: string | null
  bio?: string | null
  city?: string | null
  event_name?: string | null
  year?: string | number | null
  linkedin_url?: string | null
}

export interface SpeakersJuryResponse {
  speakers: SpeakerJuryMember[]
  jury: SpeakerJuryMember[]
}

export async function fetchSpeakersAndJury(params: {
  type?: 'speaker' | 'jury'
} = {}): Promise<SpeakersJuryResponse> {
  const qs = new URLSearchParams()
  if (params.type) qs.set('type', params.type)
  const query = qs.toString() ? `?${qs.toString()}` : ''

  for (const origin of getApiOrigins()) {
    try {
      const res = await fetch(`${origin}/api/v1/public/web-speakers-jury${query}`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) continue
      const json = await res.json().catch(() => null)
      const data = json?.data
      if (data && (Array.isArray(data.speakers) || Array.isArray(data.jury))) {
        return {
          speakers: Array.isArray(data.speakers) ? data.speakers : [],
          jury: Array.isArray(data.jury) ? data.jury : [],
        }
      }
    } catch {
      // try next origin
    }
  }

  return { speakers: [], jury: [] }
}
