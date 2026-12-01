'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Sparkles,
  ArrowRight,
  Download,
  FolderDown,
  Filter,
  FileText,
  Image as ImageIcon,
  CheckCircle2,
} from 'lucide-react'
import { BrandTableOfContents } from '@/components/brand/brand-table-of-contents'
import { AssetDownloadCard } from '@/components/brand/asset-download-card'
import { BRAND_ASSETS, BrandAsset } from '@/lib/data/brand-hub'

const TOC_ITEMS = [
  { id: 'library-overview', title: 'Asset Library Overview', level: 2 as const },
  { id: 'guideline-documents', title: 'Brand Guidelines PDF', level: 2 as const },
  { id: 'logo-assets', title: 'Approved Logo Assets', level: 2 as const },
  { id: 'asset-specs', title: 'File Specifications', level: 2 as const },
]

export default function BrandAssetsPage() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'logo' | 'guideline'>('all')

  const filteredAssets = BRAND_ASSETS.filter((asset) => {
    if (selectedFilter === 'all') return true
    return asset.category === selectedFilter
  })

  const guidelineAssets = BRAND_ASSETS.filter((a) => a.category === 'guideline')
  const logoAssets = BRAND_ASSETS.filter((a) => a.category === 'logo')

  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Central Viewport */}
      <div className="flex-1 px-5 sm:px-8 md:px-10 py-8 sm:py-12 max-w-6xl w-full space-y-12 min-w-0">
        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text">
            RESOURCES &amp; DOWNLOADS
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold font-poppins text-slate-900 tracking-tight">
            Approved Brand Asset Library
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            Download master vector artworks, uncompressed transparent PNGs, reverse lockups, and the
            complete official Brand Guidelines PDF.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 1. LIBRARY OVERVIEW & FILTER PILLS                                        */}
        {/* ========================================================================= */}
        <section id="library-overview" className="space-y-5 scroll-mt-36">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              All Brand Resources ({filteredAssets.length})
            </h2>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl w-fit">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  selectedFilter === 'all'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Assets
              </button>
              <button
                onClick={() => setSelectedFilter('logo')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  selectedFilter === 'logo'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Logos ({logoAssets.length})
              </button>
              <button
                onClick={() => setSelectedFilter('guideline')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  selectedFilter === 'guideline'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Guidelines ({guidelineAssets.length})
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. MASTER BRAND GUIDELINES PDF (WHITE WITH LOGO GRADIENT BORDER)           */}
        {/* ========================================================================= */}
        {(selectedFilter === 'all' || selectedFilter === 'guideline') && (
          <section id="guideline-documents" className="space-y-4 scroll-mt-36">
            <div className="relative p-[2px] rounded-2xl bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#E11D48] shadow-md hover:shadow-lg transition-all">
              <div className="w-full h-full bg-white rounded-[14px] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text">
                    OFFICIAL MASTER DOCUMENT • V1.1
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900">
                    Peers Global Brand Guidelines PDF
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-normal leading-relaxed">
                    The primary authority for corporate identity, logo placement, typography, and color
                    standards. Essential reference for design agencies, web developers, and media partners.
                  </p>
                </div>

                <a
                  href="/brand/Peers_Global_Brand_Guidelines_v1.1.pdf"
                  download
                  className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-700 via-indigo-600 to-red-600 hover:from-blue-800 hover:to-red-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-white shrink-0" strokeWidth={2.5} />
                  <span className="text-white">Download PDF (7.0 MB)</span>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* ========================================================================= */}
        {/* 3. LOGO ASSETS GRID                                                       */}
        {/* ========================================================================= */}
        <section id="logo-assets" className="space-y-6 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              APPROVED LOGO PACKAGES
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Logo Packages &amp; Variations
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Direct downloads for transparent and solid logo artworks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filteredAssets
              .filter((a) => a.category !== 'guideline')
              .map((asset) => (
                <AssetDownloadCard key={asset.id} asset={asset} />
              ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. FILE SPECIFICATIONS & HELP                                             */}
        {/* ========================================================================= */}
        <section id="asset-specs" className="space-y-4 pt-4 border-t border-slate-100">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              FILE SPECIFICATIONS &amp; HELP
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              File Format Selection Guide
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <span className="font-bold text-blue-700 uppercase tracking-wider block">PNG Format</span>
              <p className="text-slate-600 leading-relaxed">
                Best for Microsoft PowerPoint decks, Word documents, email signatures, and web mockups.
                Supplied at 2160×2160px for high-density Retina displays.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <span className="font-bold text-purple-700 uppercase tracking-wider block">SVG / Vectors</span>
              <p className="text-slate-600 leading-relaxed">
                Infinitely scalable vector artwork for professional Adobe Illustrator, Figma, large vinyl
                banners, stage backdrops, and laser engraving.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <span className="font-bold text-rose-700 uppercase tracking-wider block">PDF Guide</span>
              <p className="text-slate-600 leading-relaxed">
                Comprehensive offline handbook for agency creative directors, containing complete CMYK
                swatch proofs and spacing specifications.
              </p>
            </div>
          </div>
        </section>

        {/* Next / Previous Navigation */}
        <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/brand/do-dont"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Do&apos;s & Don&apos;ts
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
