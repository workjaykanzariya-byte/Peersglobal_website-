'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Sparkles,
  ArrowRight,
  Palette,
  Copy,
  Check,
  ShieldCheck,
  FileCode,
  Download,
} from 'lucide-react'
import { BrandTableOfContents } from '@/components/brand/brand-table-of-contents'
import { ColorSwatchCard } from '@/components/brand/color-swatch-card'
import { BRAND_COLORS, DIGITAL_GRADIENT } from '@/lib/data/brand-hub'

const TOC_ITEMS = [
  { id: 'overview', title: 'Color System Overview', level: 2 as const },
  { id: 'primary-colors', title: 'Primary Palette (Core)', level: 2 as const },
  { id: 'secondary-colors', title: 'Secondary & Neutral Palette', level: 2 as const },
  { id: 'digital-gradient', title: 'Digital Horizon Gradient', level: 2 as const },
  { id: 'accessibility', title: 'Accessibility & Contrast', level: 2 as const },
  { id: 'css-tokens', title: 'CSS Variables & Tokens', level: 2 as const },
]

export default function BrandColorsPage() {
  const [copiedGradient, setCopiedGradient] = useState(false)
  const [copiedTokens, setCopiedTokens] = useState(false)

  const primaryColors = BRAND_COLORS.filter((c) => c.isPrimary)
  const secondaryColors = BRAND_COLORS.filter((c) => !c.isPrimary)

  const handleCopyGradient = () => {
    navigator.clipboard.writeText(DIGITAL_GRADIENT.css)
    setCopiedGradient(true)
    setTimeout(() => setCopiedGradient(false), 2000)
  }

  const cssTokensString = `:root {
  --color-peers-blue: #1E4ED8;
  --color-peers-red: #E53935;
  --color-peers-white: #FFFFFF;
  --color-peers-dark-grey: #4B5563;
  --color-peers-light-grey: #F5F7FA;
  --color-peers-accent-blue: #3B82F6;
  --color-peers-gold: #D4AF37;
  --gradient-peers-horizon: linear-gradient(135deg, #1D4ED8 0%, #6366F1 50%, #E11D48 100%);
}`

  const handleCopyTokens = () => {
    navigator.clipboard.writeText(cssTokensString)
    setCopiedTokens(true)
    setTimeout(() => setCopiedTokens(false), 2000)
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Central Viewport */}
      <div className="flex-1 px-5 sm:px-8 md:px-10 py-8 sm:py-12 max-w-6xl w-full space-y-12 min-w-0">
        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text">
            VISUAL IDENTITY • COLOR SYSTEM
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold font-poppins text-slate-900 tracking-tight">
            Color Palette & System
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            Our colors convey trust, entrepreneurial vitality, and institutional clarity. Each color
            features precise digital HEX, screen RGB, and commercial printing CMYK standards.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 1. COLOR OVERVIEW                                                         */}
        {/* ========================================================================= */}
        <section id="overview" className="space-y-4 scroll-mt-36">
          <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
            COLOR HIERARCHY &amp; SPECIFICATIONS
          </p>
          <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
            Palette Architecture
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The Peers Global color hierarchy is calibrated for high accessibility. <strong>Brand Blue</strong>{' '}
            anchors credibility and stability, <strong>Brand Red</strong> sparks energy and community
            vitality, while our neutral slates and golds provide refined elegance. Click on any code to
            copy it to your clipboard.
          </p>
        </section>

        {/* ========================================================================= */}
        {/* 2. PRIMARY PALETTE                                                        */}
        {/* ========================================================================= */}
        <section id="primary-colors" className="space-y-6 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              PRIMARY CORE PALETTE
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Primary Brand Colors
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              The primary colors that establish instant recognition of the Peers Global identity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {primaryColors.map((color) => (
              <ColorSwatchCard key={color.name} color={color} />
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. SECONDARY & NEUTRAL PALETTE                                            */}
        {/* ========================================================================= */}
        <section id="secondary-colors" className="space-y-6 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              SECONDARY &amp; ACCENT PALETTE
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Secondary & Neutral Accents
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Supporting shades for body copy, surface contrast, interactive states, and honorary milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {secondaryColors.map((color) => (
              <ColorSwatchCard key={color.name} color={color} />
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. DIGITAL HORIZON GRADIENT                                               */}
        {/* ========================================================================= */}
        <section id="digital-gradient" className="space-y-6 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              DIGITAL HORIZON GRADIENT
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Interactive Digital Gradient
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Used for interactive UI buttons, hero section luminous borders, and energetic campaign
              headers.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-xs">
            {/* Visual gradient display */}
            <div
              className="h-36 w-full p-6 flex flex-col justify-between text-white"
              style={{ background: DIGITAL_GRADIENT.css }}
            >
              <span className="text-[11px] font-bold uppercase tracking-widest text-white/90">
                CSS LINEAR GRADIENT (135°)
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-poppins">{DIGITAL_GRADIENT.name}</h3>
                <p className="text-xs text-white/90">#1D4ED8 (Blue) → #6366F1 (Indigo) → #E11D48 (Rose Red)</p>
              </div>
            </div>

            {/* Gradient code & copy */}
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50">
              <code className="text-xs font-mono text-slate-800 break-all select-all">
                {DIGITAL_GRADIENT.css}
              </code>
              <button
                onClick={handleCopyGradient}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 shadow-2xs hover:bg-slate-100 text-slate-700 transition-colors"
              >
                {copiedGradient ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-700" />
                    <span>Copy CSS</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. ACCESSIBILITY & CONTRAST                                               */}
        {/* ========================================================================= */}
        <section id="accessibility" className="space-y-6 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              ACCESSIBILITY &amp; CONTRAST RATIOS
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Accessibility & WCAG Compliance
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              All digital color pairings are designed to meet or exceed WCAG 2.1 Level AA contrast
              ratios (4.5:1 for body copy, 3:1 for large display text).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Brand Blue on White</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Contrast ratio <strong>8.6:1</strong> — Exceeds WCAG AAA standard for both small text
                  and large headlines.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Dark Grey on Light Grey</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Contrast ratio <strong>6.8:1</strong> — Exceeds WCAG AA standard for sustained reading
                  comfort.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. CSS VARIABLES & DEVELOPER TOKENS                                       */}
        {/* ========================================================================= */}
        <section id="css-tokens" className="space-y-4 scroll-mt-36">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              CSS Design Tokens
            </h2>
            <button
              onClick={handleCopyTokens}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
            >
              {copiedTokens ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Tokens Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-blue-700" />
                  <span>Copy Variables</span>
                </>
              )}
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto shadow-sm">
            <pre className="leading-relaxed">{cssTokensString}</pre>
          </div>
        </section>

        {/* Next / Previous Navigation */}
        <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/brand/logos"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Logo Guidelines
          </Link>
          <Link
            href="/brand/typography"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <span>Typography</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Right Sticky TOC */}
      <BrandTableOfContents items={TOC_ITEMS} />
    </div>
  )
}
