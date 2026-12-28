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

export interface WebsiteLeaderRole {
  id: string
  name: string
  key: string
  leaders_count: number
}

export interface WebsiteLeader {
  id: string
  name: string
  profile_photo_url: string | null
  business_category: string | null
  city: string | null
  country: string | null
  company_name: string | null
  designation: string | null
  role_id: string
  role_name: string
  role_key: string
  message?: string | null
  linkedin_url?: string | null
}

export interface WebsiteLeadersResponse {
  roles: WebsiteLeaderRole[]
  leaders: WebsiteLeader[]
}

export async function fetchWebsiteLeaders(params: {
  role_key?: string
  city?: string
  search?: string
} = {}): Promise<WebsiteLeadersResponse> {
  const qs = new URLSearchParams()
  if (params.role_key) qs.set('role_key', params.role_key)
  if (params.city) qs.set('city', params.city)
  if (params.search) qs.set('search', params.search)
  const query = qs.toString() ? `?${qs.toString()}` : ''

  for (const origin of getApiOrigins()) {
    try {
      const res = await fetch(`${origin}/api/v1/public/website-leaders${query}`, {
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) {
        console.error('[website-leaders] HTTP', res.status, origin)
        continue
      }
      const json = await res.json().catch(() => null)
      const data = json?.data
      if (data && (Array.isArray(data.roles) || Array.isArray(data.leaders))) {
        return {
          roles: Array.isArray(data.roles) ? data.roles : [],
          leaders: Array.isArray(data.leaders) ? data.leaders : [],
        }
      }
    } catch (err) {
      console.error('[website-leaders] fetch failed for', origin, err)
    }
  }

  return { roles: [], leaders: [] }
}
