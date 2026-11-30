'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * AnimatedBorderSync Controller
 * Globally ensures that every card with animated SVG border tracing on any page
 * has its SVG stroke-dasharray and stroke-dashoffset precisely matched to its
 * actual physical perimeter in pixels.
 *
 * This completely eliminates:
 * 1. Animated line stopping, pausing, or stalling at corners after 1 loop.
 * 2. Visual jumps or seam gaps between loop cycles.
 * 3. Detachment at rounded corners across all responsive viewports.
 */
export function AnimatedBorderSync() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const syncCard = (card: HTMLElement) => {
      const rect = card.querySelector('svg.animated-border-svg rect') as SVGRectElement | null
      if (rect && rect.hasAttribute('pathLength')) {
        rect.removeAttribute('pathLength')
      }

      let p = 0
      if (rect && typeof rect.getTotalLength === 'function') {
        try {
          p = Math.round(rect.getTotalLength())
        } catch (e) {
          // fallback below
        }
      }

      if (!p) {
        const w = card.offsetWidth
        const h = card.offsetHeight
        if (!w || !h) return
        // Default radius 24px (1.5rem)
        p = Math.round(2 * (w + h) - (8 - 2 * Math.PI) * 24)
      }

      if (p > 0) {
        const dash = Math.round(p * 0.25)
        const gap = p - dash
        card.style.setProperty('--card-p', `${p}px`)
        card.style.setProperty('--card-dash', `${dash}px`)
        card.style.setProperty('--card-gap', `${gap}px`)
      }
    }

    const syncAll = () => {
      const cards = document.querySelectorAll<HTMLElement>('.animated-glow-card')
      cards.forEach(syncCard)
      return cards
    }

    const cards = syncAll()

    // Observe size changes (responsive layout, fonts loading, etc.)
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        syncCard(entry.target as HTMLElement)
      }
    })
    cards.forEach((c) => ro.observe(c))

    // Ensure immediate sub-pixel accuracy before hover animation triggers
    const handleMouseEnter = (e: MouseEvent) => {
      const card = (e.target as HTMLElement)?.closest('.animated-glow-card') as HTMLElement | null
      if (card) {
        syncCard(card)
      }
    }

    document.addEventListener('mouseenter', handleMouseEnter, true)

    return () => {
      ro.disconnect()
      document.removeEventListener('mouseenter', handleMouseEnter, true)
    }
  }, [pathname])

  return null
}
