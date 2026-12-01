'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Sparkles,
  ArrowRight,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Download,
  AlertTriangle,
} from 'lucide-react'
import { BrandTableOfContents } from '@/components/brand/brand-table-of-contents'
import { AssetDownloadCard } from '@/components/brand/asset-download-card'
import { BRAND_ASSETS } from '@/lib/data/brand-hub'

const TOC_ITEMS = [
  { id: 'overview', title: 'Logo Overview', level: 2 as const },
  { id: 'horizontal-lockup', title: 'Primary Horizontal Lockup', level: 2 as const },
  { id: 'vertical-lockup', title: 'Stacked Vertical Lockup', level: 2 as const },
  { id: 'emblem-mark', title: 'The Emblem Mark', level: 2 as const },
  { id: 'clear-space', title: 'Clear Space & Safe Zone (X)', level: 2 as const },
  { id: 'minimum-sizing', title: 'Minimum Sizing (90px / 25mm)', level: 2 as const },
  { id: 'downloads', title: 'Download Logo Assets', level: 2 as const },
]

export default function BrandLogosPage() {
  const logoAssets = BRAND_ASSETS.filter((a) => a.category === 'logo')

  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Central Viewport */}
      <div className="flex-1 px-5 sm:px-8 md:px-10 py-8 sm:py-12 max-w-6xl w-full space-y-12 min-w-0">
        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text">
            VISUAL IDENTITY • LOGO GUIDELINES
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold font-poppins text-slate-900 tracking-tight">
            Logo Guidelines & Standards
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            Our logo is the primary symbol of Peers Global. It reflects mathematical harmony, geometric
            precision, and the enduring unity between business partners and friends.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 1. LOGO OVERVIEW                                                          */}
        {/* ========================================================================= */}
        <section id="overview" className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              LOGO ANATOMY &amp; PHILOSOPHY
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Anatomy & Construction
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The Peers Global mark consists of two engineered components: the <strong>Emblem Mark</strong>{' '}
              (a multifaceted geometric hexagon symbolizing interconnected industry nodes) and the{' '}
              <strong>Wordmark</strong> with subtitle (&ldquo;Community of Collaboration&rdquo;).
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="relative w-full md:w-1/2 h-36 flex items-center justify-center p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="relative w-56 h-16">
                <Image
                  src="/brand/logos/peers-global-horizontal-transparent.png"
                  alt="Peers Global Primary Lockup"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-3 text-xs text-slate-600">
              <div className="space-y-1">
                <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px] block">
                  1. The Geometric Emblem
                </span>
                <p>
                  Hexagonal nodes and intersecting circles convey global reach, peer-to-peer reciprocity,
                  and structured governance.
                </p>
              </div>

              <div className="space-y-1 pt-2 border-t border-slate-100">
                <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px] block">
                  2. The Poppins Wordmark
                </span>
                <p>
                  Clean, modern geometric sans-serif lettering designed for instantaneous readability
                  across international media.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. PRIMARY HORIZONTAL LOCKUP                                              */}
        {/* ========================================================================= */}
        <section id="horizontal-lockup" className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              PRIMARY HORIZONTAL LOCKUP
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Standard Horizontal Logo
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Our standard and preferred brand signature for websites, letterheads, email footers, and
              horizontal banners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Color on Light */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Full Color on White
              </span>
              <div className="h-32 bg-slate-50/70 rounded-xl flex items-center justify-center p-4 border border-slate-100">
                <div className="relative w-48 h-12">
                  <Image
                    src="/brand/logos/peers-global-horizontal.png"
                    alt="Horizontal Color Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-[11px] text-slate-500">
                Primary use across light backgrounds, white documents, and web navbars.
              </p>
            </div>

            {/* Reverse White on Dark */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xs space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Monochrome White Reverse
              </span>
              <div className="h-32 bg-slate-950/80 rounded-xl flex items-center justify-center p-4 border border-slate-800">
                <div className="relative w-48 h-12">
                  <Image
                    src="/brand/logos/peers-global-horizontal-white.png"
                    alt="Horizontal White Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-[11px] text-slate-400">
                Mandatory for dark navy footers, black sponsor backdrops, and tinted photography.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. STACKED VERTICAL LOCKUP                                                */}
        {/* ========================================================================= */}
        <section id="vertical-lockup" className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              STACKED VERTICAL LOCKUP
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Vertical Stacked Lockup
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Used when horizontal space is limited, including square containers, conference badge
              lanyards, stage podiums, and social media avatars.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col sm:flex-row items-center gap-6">
            <div className="w-full sm:w-48 h-48 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center p-4 shrink-0">
              <div className="relative w-36 h-36">
                <Image
                  src="/brand/logos/peers-global-vertical.png"
                  alt="Vertical Stacked Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-slate-600">
              <h4 className="font-bold text-slate-900 font-poppins">Usage Guidelines</h4>
              <ul className="space-y-1.5 list-disc list-inside text-xs">
                <li>Ideal for square or portrait aspect ratios (1:1 and 4:5).</li>
                <li>The emblem is horizontally centered precisely above the wordmark.</li>
                <li>Do not adjust the vertical gap between the emblem and the wordmark.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. THE EMBLEM MARK                                                        */}
        {/* ========================================================================= */}
        <section id="emblem-mark" className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              THE GEOMETRIC EMBLEM
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Standalone Emblem Mark
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              The standalone mark for digital applications where the full wordmark would be illegible.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-4">
              <div className="w-20 h-20 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center p-2 shrink-0">
                <div className="relative w-14 h-14">
                  <Image
                    src="/brand/logos/peers-global-emblem-transparent.png"
                    alt="Emblem"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <h4 className="font-bold text-slate-900 font-poppins">Standalone Icon</h4>
                <p className="text-slate-500">
                  Approved for mobile app icons, browser favicons, watermark stamps, and compact UI pills.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xs flex items-center gap-4">
              <div className="w-20 h-20 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center p-2 shrink-0">
                <div className="relative w-14 h-14 brightness-0 invert">
                  <Image
                    src="/brand/logos/peers-global-emblem-transparent.png"
                    alt="Emblem White"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="space-y-1 text-xs text-slate-300">
                <h4 className="font-bold text-white font-poppins">Reverse Mark</h4>
                <p className="text-slate-400">
                  Approved for dark UI headers, app splash screens, and embossed stationery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. CLEAR SPACE & SAFE ZONE (X)                                            */}
        {/* ========================================================================= */}
        <section id="clear-space" className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              CLEAR SPACE SPECIFICATIONS
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Safe Zone: The &ldquo;X&rdquo; Rule
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              To preserve maximum visual authority, a perimeter exclusion zone must always surround the
              logo.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
            <div className="relative p-8 rounded-xl bg-blue-50/40 border-2 border-dashed border-blue-300 flex items-center justify-center">
              <div className="relative w-64 h-16 bg-white rounded-lg p-2 shadow-xs border border-blue-200 flex items-center justify-center">
                <div className="relative w-48 h-12">
                  <Image
                    src="/brand/logos/peers-global-horizontal-transparent.png"
                    alt="Clear Space Diagram"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Measurement indicators */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold text-blue-600 bg-white px-1.5 py-0.5 rounded border border-blue-200 shadow-2xs">
                Clear Space = X
              </div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold text-blue-600 bg-white px-1.5 py-0.5 rounded border border-blue-200 shadow-2xs">
                Clear Space = X
              </div>
              <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-mono font-bold text-blue-600 bg-white px-1.5 py-0.5 rounded border border-blue-200 shadow-2xs">
                X
              </div>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono font-bold text-blue-600 bg-white px-1.5 py-0.5 rounded border border-blue-200 shadow-2xs">
                X
              </div>
            </div>

            <div className="text-xs text-slate-600 space-y-1.5">
              <p>
                <strong>The Safe Margin (X):</strong> Equals the height of the capital letter{' '}
                <strong>&ldquo;P&rdquo;</strong> in the wordmark.
              </p>
              <p>
                Never place text, headlines, secondary logos, photo subjects, or decorative border lines
                inside this exclusion perimeter.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. MINIMUM SIZING (90px / 25mm)                                           */}
        {/* ========================================================================= */}
        <section id="minimum-sizing" className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              MINIMUM SIZE THRESHOLDS
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Minimum Sizing Standards
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Strict minimum size thresholds ensure that the emblem&apos;s geometric facets and tagline stay
              crisp and legible.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-700 block">
                Digital Screens
              </span>
              <p className="text-2xl font-bold font-poppins text-slate-900 pt-1">90 pixels wide</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Never render the full horizontal logo smaller than 90px wide on web, mobile, or digital
                signage displays.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-700 block">
                Print Publications
              </span>
              <p className="text-2xl font-bold font-poppins text-slate-900 pt-1">25 mm (1.0 inch)</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                In brochures, stationery, business cards, and print ads, never print smaller than 25mm in
                width.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 7. DOWNLOAD LOGO ASSETS                                                    */}
        {/* ========================================================================= */}
        <section id="downloads" className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              MASTER VECTOR &amp; PNG ASSETS
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Download Official Logo Assets
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              High-resolution uncompressed master PNG and vector files.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {logoAssets.map((asset) => (
              <AssetDownloadCard key={asset.id} asset={asset} />
            ))}
          </div>
        </section>

        {/* Next / Previous Navigation */}
        <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/brand"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Brand Hub Home
          </Link>
          <Link
            href="/brand/colors"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <span>Color System</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Right Sticky TOC */}
      <BrandTableOfContents items={TOC_ITEMS} />
    </div>
  )
}
