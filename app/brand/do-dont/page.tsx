'use client'

import React from 'react'
import Link from 'next/link'
import {
  ShieldAlert,
  ArrowRight,
  AlertOctagon,
  CheckCircle2,
  XCircle,
  Download,
} from 'lucide-react'
import { BrandTableOfContents } from '@/components/brand/brand-table-of-contents'
import { DoDontCard } from '@/components/brand/do-dont-card'
import { DO_DONT_RULES } from '@/lib/data/brand-hub'

const TOC_ITEMS = [
  { id: 'governance-overview', title: 'Governance Overview', level: 2 as const },
  { id: 'negative-rules', title: 'The 8 Strict Negative Rules', level: 2 as const },
  { id: 'legal-notice', title: 'Trademark & Usage Policy', level: 2 as const },
]

export default function BrandDoDontPage() {
  return (
    <div className="flex flex-col lg:flex-row min-h-full">
      {/* Central Viewport */}
      <div className="flex-1 px-5 sm:px-8 md:px-10 py-8 sm:py-12 max-w-6xl w-full space-y-12 min-w-0">
        {/* Header */}
        <div className="space-y-3 pb-6 border-b border-slate-100">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text">
            BRAND GOVERNANCE • LOGO STANDARDS
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold font-poppins text-slate-900 tracking-tight">
            Do&apos;s and Don&apos;ts
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            To safeguard the credibility of Peers Global and maintain trademark integrity, all internal
            teams, city chapters, and external partners must strictly adhere to these negative rules.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 1. GOVERNANCE OVERVIEW                                                    */}
        {/* ========================================================================= */}
        <section id="governance-overview" className="space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              TRADEMARK ENFORCEMENT
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Legal Governance & Compliance
            </h2>
          </div>
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-50/60 border border-amber-200/80 flex items-start gap-4">
            <AlertOctagon className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <h3 className="font-bold text-slate-900 font-poppins">Strict Trademark Enforcement</h3>
              <p>
                The Peers Global name, geometric hexagonal emblem, and official lockups are protected by
                trademark laws. Modifying, skewing, or misrepresenting these assets undermines brand equity
                and may result in termination of co-branding permissions.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. THE 8 STRICT NEGATIVE RULES                                            */}
        {/* ========================================================================= */}
        <section id="negative-rules" className="space-y-8">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest brand-gradient-text mb-1">
              THE 8 STRICT NEGATIVE RULES
            </p>
            <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
              Logo Misuse & Prohibited Alterations
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Each rule highlights the improper modification alongside the approved visual standard.
            </p>
          </div>

          <div className="space-y-6">
            {DO_DONT_RULES.map((rule) => (
              <DoDontCard key={rule.id} item={rule} />
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. LEGAL NOTICE & PERMISSIONS                                             */}
        {/* ========================================================================= */}
        <section id="legal-notice" className="space-y-4 pt-4 border-t border-slate-100">
          <h2 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 tracking-tight">
            Commercial Usage & Approvals
          </h2>
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs text-slate-600 leading-relaxed">
            <p>
              External agencies, sponsors, and media organizations must obtain formal written approval
              from the Peers Global Brand Office before manufacturing physical merchandise, packaging, or
              large-format outdoor advertising bearing our logo.
            </p>
            <p>
              To request brand compliance reviews or submit artwork proofs for approval, contact the
              Peers Global brand team at <strong>brand@peersglobal.com</strong> or through the official
              contact portal.
            </p>
          </div>
        </section>

        {/* Next / Previous Navigation */}
        <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
          <Link
            href="/brand/typography"
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Typography
          </Link>
          <Link
            href="/brand/assets"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <span>Asset Library</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Right Sticky TOC */}
      <BrandTableOfContents items={TOC_ITEMS} />
    </div>
  )
}
