'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Sparkles,
  ArrowRight,
  Download,
  Palette,
  Type,
  ShieldCheck,
  FolderDown,
  BookOpen,
  CheckCircle2,
  FileText,
  ExternalLink,
} from 'lucide-react'
import { BrandTableOfContents } from '@/components/brand/brand-table-of-contents'

const TOC_ITEMS = [
  { id: 'overview', title: 'Overview', level: 2 as const },
  { id: 'creed', title: 'The Brand Creed', level: 2 as const },
  { id: 'featured-guidelines', title: 'Featured Guidelines', level: 2 as const },
  { id: 'getting-started', title: 'Getting Started', level: 2 as const },
  { id: 'asset-downloads', title: 'Brand Kit Download', level: 2 as const },
  { id: 'brand-support', title: 'Assistance & Support', level: 2 as const },
]

export default function BrandHubPage() {
  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Center Documentation Viewport */}
      <div className="flex-1 px-5 sm:px-8 md:px-10 py-8 sm:py-12 max-w-6xl w-full space-y-12 min-w-0">
        {/* ========================================================================= */}
        {/* 1. HERO OVERVIEW SECTION                                                  */}
        {/* ========================================================================= */}
        <section id="overview" className="space-y-6 scroll-mt-36">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text">
            OFFICIAL BRAND GUIDELINES • VERSION 1.1
          </p>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins text-slate-900 tracking-tight leading-tight">
              Peers Global Brand Hub
            </h1>
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl">
              The official source for our visual identity, standards, and creative resources. Use
              these assets and rules to represent Peers Global accurately across all digital, print,
              and community touchpoints.
            </p>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/brand/logos"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-xs transition-all hover:shadow-md"
            >
              <span>Explore Logo Guidelines</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/brand/assets"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm border border-slate-200 shadow-2xs transition-all hover:border-slate-300"
            >
              <Download className="w-4 h-4 text-slate-500" />
              <span>Asset Library</span>
            </Link>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. THE BRAND CREED & MISSION                                              */}
        {/* ========================================================================= */}
        <section
          id="creed"
          className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-950 text-white p-6 sm:p-8 md:p-10 shadow-lg overflow-hidden scroll-mt-36"
        >
          {/* Subtle Ambient Lighting */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-red-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-blue-300/90">
              The Brand Creed
            </span>

            <blockquote className="text-xl sm:text-2xl md:text-3xl font-bold font-poppins leading-snug tracking-tight text-white">
              &ldquo;Peers are Partners in Business & Friends in Life.&rdquo;
            </blockquote>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-light">
              Peers Global is a business growth platform powered by community. We connect the right
              entrepreneurs and professionals to create meaningful opportunities, mutual trust, and
              long-term business success.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-300 border-t border-white/10">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Primary Goal</span>
                <span className="font-medium text-white">Global Business Collaboration</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Community Ethos</span>
                <span className="font-medium text-white">Give First & Lead with Integrity</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Standard</span>
                <span className="font-medium text-white">Category Exclusivity</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. FEATURED GUIDELINES CARDS                                              */}
        {/* ========================================================================= */}
        <section id="featured-guidelines" className="space-y-6 scroll-mt-36">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
                DOCUMENTATION DIRECTORY
              </p>
              <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
                Featured Brand Guidelines
              </h2>
            </div>
            <Link
              href="/brand/assets"
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <span>View all assets</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {/* Card 1: Logo Guidelines */}
            <Link
              href="/brand/logos"
              className="group p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform border border-blue-100">
                  <Image
                    src="/brand/logos/peers-global-emblem-transparent.png"
                    alt="Logo"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors font-poppins">
                    Logo Guidelines
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Primary horizontal lockups, vertical stacked versions, clear space math, and minimum
                    sizing thresholds.
                  </p>
                </div>
              </div>
              <div className="flex items-center text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                <span>View logo rules</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>

            {/* Card 2: Color System */}
            <Link
              href="/brand/colors"
              className="group p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform border border-indigo-100">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors font-poppins">
                    Color System
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Brand Blue (#1E4ED8), Brand Red (#E53935), secondary palettes, CMYK printing specs,
                    and digital gradients.
                  </p>
                </div>
              </div>
              <div className="flex items-center text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                <span>Inspect color codes</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>

            {/* Card 3: Typography */}
            <Link
              href="/brand/typography"
              className="group p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:scale-105 transition-transform border border-purple-100">
                  <Type className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition-colors font-poppins">
                    Typography Hierarchy
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Poppins for headings and body, Montserrat for subtitles. Live interactive font specimen
                    tester.
                  </p>
                </div>
              </div>
              <div className="flex items-center text-xs font-semibold text-purple-600 group-hover:translate-x-0.5 transition-transform">
                <span>Test type specimens</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>

            {/* Card 4: Do's and Don'ts */}
            <Link
              href="/brand/do-dont"
              className="group p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-rose-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform border border-rose-100">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-rose-600 transition-colors font-poppins">
                    Brand Governance: Do&apos;s & Don&apos;ts
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    The 8 strict negative rules. Correct versus incorrect logo usage examples with visual side-by-side cards.
                  </p>
                </div>
              </div>
              <div className="flex items-center text-xs font-semibold text-rose-600 group-hover:translate-x-0.5 transition-transform">
                <span>Review negative rules</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. GETTING STARTED SECTION                                                */}
        {/* ========================================================================= */}
        <section id="getting-started" className="space-y-6 pt-4 border-t border-slate-100 scroll-mt-36">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              FOUNDATIONAL PRINCIPLES
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Getting Started
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Whether you are an agency creating marketing assets, a press outlet featuring our
              leadership, or a Circle Director promoting an upcoming meeting, follow these fundamentals.
            </p>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">1. Select the Right Logo Lockup</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Use the <strong>Horizontal Logo</strong> for websites, letterheads, and horizontal banners.
                  Use the <strong>Stacked Vertical Logo</strong> for square avatars, badges, and vertical signage.
                  Use the <strong>Emblem Mark</strong> only when space is severely constrained (favicons, app icons).
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">2. Protect the Clear Space</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Always preserve a perimeter safe zone equal to the height of the letter &quot;P&quot; around all
                  edges of the logo. Never place copy, graphics, or borders inside this boundary.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">3. Maintain Color Accuracy</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Never approximate colors by eye. Use <strong>#1E4ED8</strong> for digital screens and{' '}
                  <strong>CMYK 86/64/0/15</strong> for commercial offset printing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. DOWNLOAD OFFICIAL BRAND KIT PDF (WHITE WITH LOGO GRADIENT BORDER)       */}
        {/* ========================================================================= */}
        <section id="asset-downloads" className="space-y-4 scroll-mt-36">
          <div className="relative p-[2px] rounded-2xl bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#E11D48] shadow-md hover:shadow-lg transition-all">
            <div className="w-full h-full bg-white rounded-[14px] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text">
                  OFFICIAL MASTER DOCUMENT • V1.1
                </p>
                <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900">
                  Download the Official Brand Guidelines PDF
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
                  Get the complete 13-page master brand manual containing print color proofs, logo
                  specifications, and comprehensive corporate guidelines.
                </p>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="/brand/Peers_Global_Brand_Guidelines_v1.1.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-700 via-indigo-600 to-red-600 hover:from-blue-800 hover:to-red-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-white shrink-0" strokeWidth={2.5} />
                  <span className="text-white">Download PDF (7.0 MB)</span>
                </a>

                <Link
                  href="/brand/assets"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm border border-slate-200 transition-colors shadow-2xs"
                >
                  <FolderDown className="w-4 h-4 text-slate-500" />
                  <span>All Assets</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. BRAND SUPPORT & ASSISTANCE                                             */}
        {/* ========================================================================= */}
        <section id="brand-support" className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 scroll-mt-36">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 font-poppins">
            Need Brand Approval or Custom Co-Branding?
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            If you are producing official event banners, sponsorship merchandise, or co-branded collateral,
            our brand governance team is available to review proofs and approve high-resolution vector exports.
          </p>
          <div className="pt-1 flex items-center gap-4 text-xs font-semibold text-blue-600">
            <Link href="/contact" className="hover:underline flex items-center gap-1">
              Contact Brand Support <ArrowRight className="w-3 h-3" />
            </Link>
            <Link href="/about" className="hover:underline flex items-center gap-1 text-slate-500">
              About Peers Global <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </section>
      </div>

      {/* Right Sticky Table of Contents */}
      <BrandTableOfContents items={TOC_ITEMS} />
    </div>
  )
}
