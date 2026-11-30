'use client'

import React, { useId, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

export interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  innerClassName?: string
  gradientId?: string
  borderRadius?: number
  as?: React.ElementType
  tabIndex?: number
  role?: string
}

/**
 * GlowCard Component
 * Reusable card with dynamic animated SVG border trace and brand glow elevation on hover.
 * Inspired by the Peers Global brand gradient: #1D4ED8 (Blue) -> #6366F1 (Indigo) -> #E11D48 (Rose/Pink).
 * Uses SVG rect with exact pixel border-radius so the moving beam perfectly hugs the container border without detaching.
 * Automatically synchronizes stroke dash length and keyframe loop offset to ensure seamless continuous motion without stopping.
 */
export const GlowCard = React.forwardRef<HTMLDivElement, GlowCardProps>(
  function GlowCard(
    {
      children,
      className,
      innerClassName,
      gradientId: customGradientId,
      borderRadius = 24,
      as: Component = 'div',
      tabIndex = 0,
      role = 'article',
      style,
      ...rest
    },
    forwardedRef
  ) {
    const internalRef = useRef<HTMLDivElement>(null)
    const cardEl = (forwardedRef as React.RefObject<HTMLDivElement>) || internalRef
    const rectRef = useRef<SVGRectElement>(null)
    const rawId = useId()
    const safeId = rawId.replace(/[^a-zA-Z0-9-_]/g, '')
    const gradientId = customGradientId || `glowCardStroke-${safeId}`

    useEffect(() => {
      const card = cardEl.current
      if (!card) return

      const measureAndSync = () => {
        let p = 0
        const rect = rectRef.current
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
          // Exact perimeter for rounded rect with corner radius R:
          // P = 2*(w + h) - (8 - 2*Math.PI)*R
          p = Math.round(2 * (w + h) - (8 - 2 * Math.PI) * borderRadius)
        }

        if (p > 0) {
          const dash = Math.round(p * 0.25)
          const gap = p - dash
          card.style.setProperty('--card-p', `${p}px`)
          card.style.setProperty('--card-dash', `${dash}px`)
          card.style.setProperty('--card-gap', `${gap}px`)
        }
      }

      measureAndSync()
      const ro = new ResizeObserver(measureAndSync)
      ro.observe(card)

      const handleMouseEnter = () => measureAndSync()
      card.addEventListener('mouseenter', handleMouseEnter)

      return () => {
        ro.disconnect()
        card.removeEventListener('mouseenter', handleMouseEnter)
      }
    }, [borderRadius, cardEl])

    // Center the 2px stroke precisely on the card border (R - 1)
    const rx = Math.max(0, borderRadius - 1)

    return (
      <Component
        ref={cardEl}
        className={cn('animated-glow-card group', className)}
        tabIndex={tabIndex}
        role={role}
        style={style}
        {...rest}
      >
        <svg
          className="animated-border-svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <rect
            ref={rectRef}
            x="0"
            y="0"
            width="100%"
            height="100%"
            rx={rx}
            ry={rx}
            className="animated-border-path"
            style={{
              stroke: `url(#${gradientId})`,
            }}
          />
        </svg>
        <div className={cn('animated-glow-card-inner', innerClassName)}>
          {children}
        </div>
      </Component>
    )
  }
)
