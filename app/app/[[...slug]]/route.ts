import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

/**
 * Fixed Unity backend origin (never user-controlled to prevent open-proxy / SSRF).
 */
const UNITY_ORIGIN = 'https://unity.peersglobal.com'

/**
 * Path mapping mode verified against https://unity.peersglobal.com on 2026-12-01:
 * - 'strip' (Mapping B — ACTIVE): strips `/app` prefix so `/app/share?...` -> `https://unity.peersglobal.com/share?...`
 * - 'preserve' (Mapping A): keeps `/app` prefix so `/app/share?...` -> `https://unity.peersglobal.com/app/share?...`
 *   (Verified to return HTTP 500 on unity.peersglobal.com as of 2026-12-01; retained as toggle if Laravel routes change.)
 */
const PROXY_PATH_MODE: 'strip' | 'preserve' = 'strip'

const UPSTREAM_TIMEOUT_MS = 10_000
const MAX_INTERNAL_REDIRECT_HOPS = 2

const ALLOWED_BRANDED_HOSTS = new Set([
  'peersglobal.com',
  'www.peersglobal.com',
])

const STRIPPED_RESPONSE_HEADERS = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'content-encoding',
  'content-length',
  'server',
  'x-powered-by',
  'set-cookie',
])

function resolveBrandedHost(request: NextRequest): string {
  const candidate =
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    request.nextUrl.host ||
    ''
  const normalized = candidate.split(',')[0].trim().split(':')[0].toLowerCase()
  return ALLOWED_BRANDED_HOSTS.has(normalized) ? normalized : 'peersglobal.com'
}

function buildUpstreamPath(pathname: string): string | null {
  // Block encoded or literal traversal / backslash / protocol-relative tricks
  let decoded = pathname
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return null
  }

  if (
    decoded.includes('\0') ||
    decoded.includes('\\') ||
    decoded.includes('..') ||
    pathname.startsWith('//')
  ) {
    return null
  }

  if (PROXY_PATH_MODE === 'preserve') {
    return pathname.startsWith('/') ? pathname : `/${pathname}`
  }

  const stripped = pathname.replace(/^\/app(?=\/|$)/, '')
  if (!stripped) return '/'
  if (stripped.startsWith('//')) return null
  return stripped.startsWith('/') ? stripped : `/${stripped}`
}

function rewriteBackendLocation(location: string, brandedHost: string): string {
  try {
    const resolved = new URL(location, UNITY_ORIGIN)
    if (resolved.origin === UNITY_ORIGIN) {
      const prefix = resolved.pathname.startsWith('/app') ? '' : '/app'
      const normalizedPath = resolved.pathname === '/' ? '' : resolved.pathname
      return `https://${brandedHost}${prefix}${normalizedPath}${resolved.search}${resolved.hash}`
    }
    return location
  } catch {
    return `https://${brandedHost}/app`
  }
}

function buildErrorHtml(statusCode: number, rawSearch: string): string {
  const fallbackStore = 'https://play.google.com/store/apps/details?id=com.peers.peersunity'
  const searchSuffix = rawSearch ? `<!-- ref preserved cleanly -->` : ''

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Peers Global Unity</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #0f172a;
      color: #f8fafc;
      padding: 24px;
    }
    .card {
      max-width: 420px;
      width: 100%;
      background: #1e293b;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 32px 24px;
      text-align: center;
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
    }
    h1 { font-size: 20px; margin: 0 0 10px; font-weight: 700; }
    p { font-size: 14px; color: #94a3b8; line-height: 1.6; margin: 0 0 24px; }
    .btn {
      display: block;
      width: 100%;
      box-sizing: border-box;
      padding: 13px 18px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      margin-bottom: 10px;
    }
    .btn-primary {
      background: linear-gradient(90deg, #1d4ed8 0%, #e11d48 100%);
      color: #ffffff;
    }
    .btn-secondary {
      background: rgba(255, 255, 255, 0.08);
      color: #e2e8f0;
      border: 1px solid rgba(255, 255, 255, 0.14);
    }
    .code { margin-top: 14px; font-size: 11px; color: #64748b; }
  </style>
</head>
<body>
  ${searchSuffix}
  <div class="card">
    <h1>Unable to Open App Link Right Now</h1>
    <p>The Peers Global Unity link service is temporarily unavailable. You can download the app directly or return to the Peers Global website.</p>
    <a class="btn btn-primary" href="${fallbackStore}" rel="noopener noreferrer">Download Peers Global Unity</a>
    <a class="btn btn-secondary" href="https://apps.apple.com/in/app/peers-global-unity/id6739198477" rel="noopener noreferrer">Download on App Store</a>
    <a class="btn btn-secondary" href="/">Back to Peers Global</a>
    <div class="code">Status ${statusCode}</div>
  </div>
</body>
</html>`
}

async function handleProxy(request: NextRequest, method: 'GET' | 'HEAD'): Promise<NextResponse> {
  const upstreamPath = buildUpstreamPath(request.nextUrl.pathname)
  if (!upstreamPath) {
    return new NextResponse('Invalid path', {
      status: 400,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'private, no-store, no-cache, must-revalidate',
      },
    })
  }

  const rawSearch = request.nextUrl.search || ''
  const targetUrl = new URL(`${upstreamPath}${rawSearch}`, UNITY_ORIGIN)

  if (targetUrl.origin !== UNITY_ORIGIN) {
    return new NextResponse('Forbidden target', {
      status: 403,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'private, no-store, no-cache, must-revalidate',
      },
    })
  }

  const brandedHost = resolveBrandedHost(request)

  const upstreamHeaders = new Headers()
  const accept = request.headers.get('accept')
  const acceptLanguage = request.headers.get('accept-language')
  const userAgent = request.headers.get('user-agent')
  const clientRealIp = request.headers.get('x-real-ip')
  const clientForwardedFor = request.headers.get('x-forwarded-for')

  if (accept) upstreamHeaders.set('Accept', accept)
  if (acceptLanguage) upstreamHeaders.set('Accept-Language', acceptLanguage)
  if (userAgent) upstreamHeaders.set('User-Agent', userAgent)

  upstreamHeaders.set('X-Forwarded-Host', brandedHost)
  upstreamHeaders.set('X-Forwarded-Proto', 'https')
  upstreamHeaders.set('X-Forwarded-Prefix', '/app')

  if (clientRealIp) upstreamHeaders.set('X-Real-IP', clientRealIp)
  if (clientForwardedFor) upstreamHeaders.set('X-Forwarded-For', clientForwardedFor)

  try {
    let currentUrl = targetUrl
    let upstreamResponse = await fetch(currentUrl.toString(), {
      method,
      headers: upstreamHeaders,
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })

    // Follow internal canonical same-origin redirects on Unity backend (e.g. /register -> /register/)
    // so the browser stays on https://peersglobal.com/app/... without ever redirecting to unity.peersglobal.com.
    let hops = 0
    while (
      upstreamResponse.status >= 300 &&
      upstreamResponse.status < 400 &&
      hops < MAX_INTERNAL_REDIRECT_HOPS
    ) {
      const loc = upstreamResponse.headers.get('location')
      if (!loc) break

      let resolvedLoc: URL
      try {
        resolvedLoc = new URL(loc, currentUrl)
      } catch {
        break
      }

      if (resolvedLoc.origin !== UNITY_ORIGIN) {
        break
      }

      hops += 1
      currentUrl = resolvedLoc
      upstreamResponse = await fetch(currentUrl.toString(), {
        method,
        headers: upstreamHeaders,
        redirect: 'manual',
        cache: 'no-store',
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      })
    }

    // Never pass raw 5xx Laravel/Apache errors or stack traces to clients
    if (upstreamResponse.status >= 500) {
      return new NextResponse(method === 'HEAD' ? null : buildErrorHtml(502, rawSearch), {
        status: 502,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'private, no-store, no-cache, must-revalidate',
          'X-Content-Type-Options': 'nosniff',
        },
      })
    }

    const responseHeaders = new Headers()
    upstreamResponse.headers.forEach((value, key) => {
      const lower = key.toLowerCase()
      if (STRIPPED_RESPONSE_HEADERS.has(lower)) return
      if (lower === 'location') {
        responseHeaders.set('Location', rewriteBackendLocation(value, brandedHost))
        return
      }
      responseHeaders.set(key, value)
    })

    // Isolate backend session/CSRF cookies cleanly to /app
    const setCookies =
      typeof upstreamResponse.headers.getSetCookie === 'function'
        ? upstreamResponse.headers.getSetCookie()
        : []
    for (const cookie of setCookies) {
      const scopedCookie = cookie.replace(/;\s*path=\/(?=;|$)/gi, '; path=/app')
      responseHeaders.append('Set-Cookie', scopedCookie)
    }

    // Prevent accidental caching of personalized referral or share responses
    responseHeaders.set('Cache-Control', 'private, no-store, no-cache, must-revalidate')
    responseHeaders.set('Pragma', 'no-cache')
    responseHeaders.set('X-Content-Type-Options', 'nosniff')

    if (method === 'HEAD') {
      return new NextResponse(null, {
        status: upstreamResponse.status,
        headers: responseHeaders,
      })
    }

    const bodyBuffer = await upstreamResponse.arrayBuffer()
    return new NextResponse(bodyBuffer, {
      status: upstreamResponse.status,
      headers: responseHeaders,
    })
  } catch {
    return new NextResponse(method === 'HEAD' ? null : buildErrorHtml(504, rawSearch), {
      status: 502,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'private, no-store, no-cache, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  }
}

export async function GET(request: NextRequest) {
  return handleProxy(request, 'GET')
}

export async function HEAD(request: NextRequest) {
  return handleProxy(request, 'HEAD')
}

function methodNotAllowed() {
  return new NextResponse('Method Not Allowed', {
    status: 405,
    headers: {
      Allow: 'GET, HEAD',
      'Cache-Control': 'private, no-store',
    },
  })
}

export const POST = methodNotAllowed
export const PUT = methodNotAllowed
export const PATCH = methodNotAllowed
export const DELETE = methodNotAllowed
export const OPTIONS = methodNotAllowed
