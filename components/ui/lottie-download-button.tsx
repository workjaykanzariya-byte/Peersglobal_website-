'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { SITE } from '@/lib/data/site'
import { handleSmartAppDownload, useSmartAppUrl } from '@/lib/utils/app-link'
import downloadAnimationData from '@/lib/lottie/download-icon.json'

interface LottieDownloadButtonProps {
  className?: string
  showLabel?: boolean
  label?: string
  onClick?: () => void
}

/**
 * Animated Lottie Download Icon CTA for the Peers Global Unity App.
 * Uses lottie-web vector animation with automatic OS-based store routing
 * (Apple App Store on iOS/macOS, Google Play Store on Android/Windows).
 */
export function LottieDownloadButton({
  className,
  showLabel = false,
  label = 'Download App',
  onClick,
}: LottieDownloadButtonProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const smartAppUrl = useSmartAppUrl(SITE.playStoreUrl)
  const [hovered, setHovered] = React.useState(false)

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let anim: { destroy: () => void; setSpeed: (speed: number) => void } | null = null
    let cancelled = false

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches

    import('lottie-web').then((mod) => {
      if (cancelled || !containerRef.current) return
      const lottie = mod.default || mod
      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: !prefersReducedMotion,
        autoplay: !prefersReducedMotion,
        animationData: downloadAnimationData,
      })
      if (anim) {
        anim.setSpeed(1.1)
      }
    })

    return () => {
      cancelled = true
      if (anim) {
        anim.destroy()
      }
    }
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick()
    handleSmartAppDownload(e, smartAppUrl)
  }

  return (
    <div className="relative inline-flex items-center">
      <a
        href={smartAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label="Download Peers Global Unity App"
        className={cn(
          'group relative inline-flex items-center justify-center rounded-full border border-slate-200/90 bg-white hover:bg-[#EFF6FF] hover:border-[#1D4ED8]/40 transition-all duration-200 shadow-xs hover:shadow-md active:scale-[0.96] select-none cursor-pointer',
          showLabel ? 'h-11 px-5 gap-2.5 w-full' : 'size-10',
          className
        )}
      >
        <div
          ref={containerRef}
          aria-hidden="true"
          className={cn(
            'shrink-0 pointer-events-none flex items-center justify-center transition-transform duration-200 group-hover:scale-105',
            showLabel ? 'size-6' : 'size-7'
          )}
        />
        {showLabel && (
          <span className="text-sm font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
            {label}
          </span>
        )}
      </a>

      {/* Clean desktop hover tooltip */}
      {!showLabel && hovered && (
        <div
          role="tooltip"
          className="pointer-events-none absolute top-full right-0 mt-2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg animate-in fade-in slide-in-from-top-1 duration-150 z-50"
        >
          Download Unity App
        </div>
      )}
    </div>
  )
}
