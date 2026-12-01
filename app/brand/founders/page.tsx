'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react'
import { BrandTableOfContents } from '@/components/brand/brand-table-of-contents'
import { AssetDownloadCard } from '@/components/brand/asset-download-card'
import { FOUNDER_ASSETS } from '@/lib/data/brand-hub'

const TOC_ITEMS = [
  { id: 'dr-pravin-parmar', title: 'Dr. Pravin Parmar', level: 2 as const },
  { id: 'mr-vishal-parmar', title: 'Mr. Vishal Parmar', level: 2 as const },
  { id: 'usage-guidelines', title: 'Press & Attribution Rules', level: 2 as const },
]

export default function BrandFoundersPage() {
  const pravinAssets = FOUNDER_ASSETS.filter((a) => a.founderName === 'Dr. Pravin Parmar')
  const vishalAssets = FOUNDER_ASSETS.filter((a) => a.founderName === 'Mr. Vishal Parmar')

  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Central Viewport */}
      <div className="flex-1 px-5 sm:px-8 md:px-10 py-8 sm:py-12 max-w-6xl w-full space-y-12 min-w-0">
        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text">
            RESOURCES &amp; DOWNLOADS • FOUNDER PORTRAITS
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold font-poppins text-slate-900 tracking-tight">
            Official Founder Images
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            Download approved high-resolution portraits of Peers Global leadership for press
            features, event banners, speaker introductions, podcasts, and editorial publications.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 1. DR. PRAVIN PARMAR PORTRAITS                                            */}
        {/* ========================================================================= */}
        <section id="dr-pravin-parmar" className="space-y-6 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              FOUNDER
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Dr. Pravin Parmar
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              High-resolution studio, keynote, and leadership portraits ready for print and digital media.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pravinAssets.map((asset) => (
              <AssetDownloadCard key={asset.id} asset={asset} />
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. MR. VISHAL PARMAR PORTRAITS                                            */}
        {/* ========================================================================= */}
        <section id="mr-vishal-parmar" className="space-y-6 pt-4 border-t border-slate-100 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              CO-FOUNDER
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Mr. Vishal Parmar
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Official studio and event portraits ready for press articles, speaker cards, and media features.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {vishalAssets.map((asset) => (
              <AssetDownloadCard key={asset.id} asset={asset} />
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. USAGE & ATTRIBUTION GUIDELINES                                         */}
        {/* ========================================================================= */}
        <section id="usage-guidelines" className="space-y-6 pt-4 border-t border-slate-100 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              EDITORIAL &amp; MEDIA STANDARDS
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Press &amp; Attribution Rules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Approved Usage</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                <li>Use uncropped high-resolution portraits in press articles, speaker cards, and event flyers.</li>
                <li>Credit accurately as <strong>Founder / Co-Founder, Peers Global</strong> where applicable.</li>
                <li>Maintain natural color balance and original aspect ratio when resizing.</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-rose-50/40 border border-rose-200/70 space-y-2.5">
              <div className="flex items-center gap-2 text-rose-700 font-bold text-xs sm:text-sm">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Prohibited Modifications</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc list-inside">
                <li>Do not stretch, skew, or apply heavy color filters over founder portraits.</li>
                <li>Do not place logos, headlines, or watermarks directly across faces.</li>
                <li>Do not use unofficial screenshots or low-resolution social media crops.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Next / Previous Navigation */}
        <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/brand/assets"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Asset Library
          </Link>
          <Link
            href="/brand"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <span>Back to Brand Hub</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Right Sticky TOC */}
      <BrandTableOfContents items={TOC_ITEMS} />
    </div>
  )
}
