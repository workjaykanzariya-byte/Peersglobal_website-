'use client'

import React from 'react'
import { SITE } from '@/lib/data/site'

/**
 * Checks whether the current device is a mobile device (Android phone/tablet, iPhone, iPad).
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera || ''
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)
  const isTouchMac = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  return Boolean(isMobileUA || isTouchMac)
}

/**
 * Checks whether a given URL is an app screen deep link (e.g. unity.peersglobal.com/share?...)
 */
export function isAppDeepLink(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false
  return (
    url.startsWith('peersunity://') ||
    url.startsWith('unity.peersglobal.com://') ||
    url.includes('unity.peersglobal.com/share') ||
    url.includes('unity.peersglobal.com/app') ||
    url.includes('unity.peersglobal.com/share') ||
    url.includes('unity.peersglobal.com/app') ||
    url === '/download'
  )
}

/**
 * Returns the platform-appropriate store URL for desktop/laptop users:
 * - macOS desktop -> Apple App Store
 * - Windows / Linux / other desktop -> Google Play Store
 */
export function getDesktopStoreUrl(): string {
  if (typeof window === 'undefined') return SITE.playStoreUrl
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera || ''
  const isMac = /Macintosh|Mac OS X/i.test(userAgent) && !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (isMac) {
    return SITE.appStoreUrl
  }
  return SITE.playStoreUrl
}

/**
 * Returns the platform-appropriate store URL:
 * - iOS / iPadOS -> Apple App Store
 * - Android -> Google Play Store
 * - Desktop / Laptop:
 *   - macOS -> Apple App Store
 *   - Windows / other PC -> Google Play Store
 */
export function getSmartAppUrl(fallbackUrl?: string): string {
  if (typeof window === 'undefined') return fallbackUrl || SITE.playStoreUrl

  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera || ''

  // iOS detection
  const isIOS =
    /iPad|iPhone|iPod/i.test(userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

  if (isIOS) {
    return SITE.appStoreUrl
  }

  // Android detection
  const isAndroid = /android/i.test(userAgent)
  if (isAndroid) {
    return SITE.playStoreUrl
  }

  // Desktop / Laptop
  return getDesktopStoreUrl()
}

/**
 * Resolves an app link based on user device:
 * - On Mobile: preserves the deep link (e.g. unity.peersglobal.com/share?type=...) so it launches the app screen directly.
 * - On Laptop / PC (non-mobile): redirects to the store (Play Store on Windows/PC, App Store on Mac) so desktop users never land on the web fallback page.
 */
export function resolveAppLink(url?: string | null): string {
  if (!url) return SITE.playStoreUrl
  if (isAppDeepLink(url)) {
    if (typeof window !== 'undefined' && !isMobileDevice()) {
      return getDesktopStoreUrl()
    }
  }
  return url
}

/**
 * React hook to get the smart app link dynamically on mount on the client
 */
export function useSmartAppUrl(fallbackUrl?: string): string {
  const [url, setUrl] = React.useState<string>(fallbackUrl || SITE.playStoreUrl)

  React.useEffect(() => {
    setUrl(getSmartAppUrl(fallbackUrl))
  }, [fallbackUrl])

  return url
}

/**
 * Open the appropriate app store link or app link depending on user device platform:
 * - On Mobile: opens the deep link to the app screen.
 * - On Desktop / Laptop: opens the store link to download the app.
 */
export function handleSmartAppDownload(
  e?: React.MouseEvent | Event,
  targetUrl?: string
) {
  if (e && typeof (e as any).preventDefault === 'function') {
    e.preventDefault()
  }

  if (typeof window === 'undefined') return

  if (isMobileDevice() && targetUrl && isAppDeepLink(targetUrl)) {
    const storeUrl = getSmartAppUrl()
    if (targetUrl.startsWith('peersunity://') || targetUrl.startsWith('unity.peersglobal.com://')) {
      let didHide = false
      const onHide = () => {
        didHide = true
        document.removeEventListener('visibilitychange', onHide)
        window.removeEventListener('pagehide', onHide)
      }
      document.addEventListener('visibilitychange', onHide)
      window.addEventListener('pagehide', onHide)
      window.location.href = targetUrl
      setTimeout(() => {
        document.removeEventListener('visibilitychange', onHide)
        window.removeEventListener('pagehide', onHide)
        if (!didHide && document.visibilityState === 'visible') {
          window.location.href = storeUrl
        }
      }, 1500)
      return
    }
    window.location.href = targetUrl
    return
  }

  const storeUrl = getSmartAppUrl()
  window.open(storeUrl, '_blank', 'noopener,noreferrer')
}
