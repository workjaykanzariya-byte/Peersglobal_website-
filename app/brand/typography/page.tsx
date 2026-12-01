'use client'

import React from 'react'
import Link from 'next/link'
import {
  Sparkles,
  ArrowRight,
  Type,
  ExternalLink,
  CheckCircle2,
  Sliders,
} from 'lucide-react'
import { BrandTableOfContents } from '@/components/brand/brand-table-of-contents'
import { TypeSpecimen } from '@/components/brand/type-specimen'

const TOC_ITEMS = [
  { id: 'overview', title: 'Typography Overview', level: 2 as const },
  { id: 'tester', title: 'Interactive Type Tester', level: 2 as const },
  { id: 'font-families', title: 'Official Font Families', level: 2 as const },
  { id: 'type-scale', title: 'Type Hierarchy & Scale', level: 2 as const },
  { id: 'best-practices', title: 'Typographic Best Practices', level: 2 as const },
]

export default function BrandTypographyPage() {
  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Central Viewport */}
      <div className="flex-1 px-5 sm:px-8 md:px-10 py-8 sm:py-12 max-w-6xl w-full space-y-12 min-w-0">
        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text">
            VISUAL IDENTITY • TYPOGRAPHY
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold font-poppins text-slate-900 tracking-tight">
            Typography Hierarchy & Specs
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            Typography plays a pivotal role in establishing our corporate identity. We employ{' '}
            <strong>Poppins</strong> for its geometric structure and modern readability, supported by{' '}
            <strong>Montserrat</strong> for refined uppercase subtitles.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 1. OVERVIEW                                                               */}
        {/* ========================================================================= */}
        <section id="overview" className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              THE TWO-TYPEFACE SYSTEM
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Typeface Philosophy
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our typography system establishes clear visual hierarchy across both digital applications and
              executive print publications. Both typefaces are open-source and freely available via Google
              Fonts.
            </p>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. INTERACTIVE SPECIMEN TESTER                                            */}
        {/* ========================================================================= */}
        <section id="tester" className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
            INTERACTIVE SPECIMEN TESTER
          </p>
          <TypeSpecimen />
        </section>

        {/* ========================================================================= */}
        {/* 3. OFFICIAL FONT FAMILIES                                                 */}
        {/* ========================================================================= */}
        <section id="font-families" className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              OFFICIAL FONT FAMILIES
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Primary & Secondary Typefaces
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Poppins */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-700 block">
                  PRIMARY TYPEFACE
                </span>
                <Link
                  href="https://fonts.google.com/specimen/Poppins"
                  target="_blank"
                  className="text-xs text-blue-600 hover:underline flex items-center gap-1 font-medium"
                >
                  Google Fonts <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div>
                <h3 className="text-2xl font-bold font-poppins text-slate-900">Poppins</h3>
                <p className="text-xs text-slate-500 mt-0.5">Designed by Indian Type Foundry</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                A geometric sans-serif typeface with circular letterforms and clean terminals. Used for
                all page headings, titles, navigation links, and standard body copy.
              </p>

              <div className="pt-2 border-t border-slate-100 text-xs text-slate-700 space-y-1">
                <div className="font-semibold text-slate-900">Approved Weights:</div>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                  <span className="px-2 py-0.5 bg-slate-100 rounded">Regular (400)</span>
                  <span className="px-2 py-0.5 bg-slate-100 rounded">Medium (500)</span>
                  <span className="px-2 py-0.5 bg-slate-100 rounded">SemiBold (600)</span>
                  <span className="px-2 py-0.5 bg-slate-100 rounded">Bold (700)</span>
                </div>
              </div>
            </div>

            {/* Montserrat */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-700 block">
                  SECONDARY TYPEFACE
                </span>
                <Link
                  href="https://fonts.google.com/specimen/Montserrat"
                  target="_blank"
                  className="text-xs text-indigo-600 hover:underline flex items-center gap-1 font-medium"
                >
                  Google Fonts <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div>
                <h3 className="text-2xl font-bold font-montserrat text-slate-900">Montserrat</h3>
                <p className="text-xs text-slate-500 mt-0.5">Designed by Julieta Ulanovsky</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                An urban geometric sans inspired by historic signage. Used strictly for uppercase
                subtitles, badge labels, section category eyebrows, and formal certificates.
              </p>

              <div className="pt-2 border-t border-slate-100 text-xs text-slate-700 space-y-1">
                <div className="font-semibold text-slate-900">Approved Weights:</div>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                  <span className="px-2 py-0.5 bg-slate-100 rounded">Medium (500)</span>
                  <span className="px-2 py-0.5 bg-slate-100 rounded">SemiBold (600)</span>
                  <span className="px-2 py-0.5 bg-slate-100 rounded">Bold (700)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. BEST PRACTICES                                                         */}
        {/* ========================================================================= */}
        <section id="best-practices" className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
            Typographic Rules & Best Practices
          </h2>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Line Height & Spacing</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Maintain generous leading (1.5 to 1.6 for body copy; 1.15 to 1.25 for display titles).
                  Never collapse line spacing so that ascenders and descenders collide.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Letter Spacing (Tracking)</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Apply slightly tightened tracking (-0.02em to -0.015em) on large display headlines for
                  visual density. For uppercase Montserrat eyebrows, open tracking to +0.04em or +0.06em.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Line Length (Measure)</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Keep editorial paragraphs between 60 to 75 characters per line for optimal reading
                  comfort. Avoid edge-to-edge full width text spanning large monitors.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Next / Previous Navigation */}
        <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/brand/colors"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Color System
          </Link>
          <Link
            href="/brand/do-dont"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <span>Do&apos;s & Don&apos;ts</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Right Sticky TOC */}
      <BrandTableOfContents items={TOC_ITEMS} />
    </div>
  )
}
