'use client'

import { useEffect } from 'react'
import { isMobileDevice, getDesktopStoreUrl, isAppDeepLink } from '@/lib/utils/app-link'

/**
 * Global App Link Interceptor
 * - On Mobile (iOS/Android): Does nothing; allows native deep linking to launch the app directly.
 * - On Desktop / Laptop / PC: Intercepts clicks on any app deep links (e.g. unity.peersglobal.com/share?...)
 *   and redirects the user directly to the Google Play Store (on Windows/Linux) or Apple App Store (on Mac),
 *   preventing the user from ever seeing the web fallback ("Opening Peers Global Unity...") screen.
 */
export function GlobalAppLinkInterceptor() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleClick = (e: MouseEvent) => {
      // If user is on a mobile device, let the native deep link open normally
      if (isMobileDevice()) return

      const target = e.target as HTMLElement | null
      const anchor = target?.closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (href && isAppDeepLink(href)) {
        // Laptop / PC user clicked an app deep link!
        e.preventDefault()
        e.stopPropagation()
        window.open(getDesktopStoreUrl(), '_blank', 'noopener,noreferrer')
      }
    }

    // Capture phase so it intercepts before standard page navigation
    document.addEventListener('click', handleClick, true)
    return () => {
      document.removeEventListener('click', handleClick, true)
    }
  }, [])

  return null
}
