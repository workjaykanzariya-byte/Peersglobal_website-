/**
 * Shared Unity Backend API URL resolution.
 * Reads from environment variables first (dev/staging/prod),
 * falling back to https://unity.peersglobal.com only when no env var is set.
 */
function normalizeOrigin(raw?: string): string {
  return (raw || '')
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/api\/v1(?:\/leadership)?$/, '')
}

export const UNITY_API_ORIGIN =
  normalizeOrigin(process.env.LARAVEL_API_BASE_URL) ||
  normalizeOrigin(process.env.NEXT_PUBLIC_API_URL) ||
  normalizeOrigin(process.env.NEXT_PUBLIC_API_BASE_URL) ||
  'https://unity.peersglobal.com'

export const UNITY_LEADERSHIP_API_BASE = (
  process.env.NEXT_PUBLIC_LEADERSHIP_API_BASE_URL ||
  `${UNITY_API_ORIGIN}/api/v1/leadership`
).replace(/\/+$/, '')

export const UNITY_ADMIN_API_ORIGIN =
  normalizeOrigin(process.env.NEXT_PUBLIC_ADMIN_API_BASE_URL) ||
  UNITY_API_ORIGIN
