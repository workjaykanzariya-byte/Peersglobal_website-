'use client'

import React from 'react'
import Image from 'next/image'
import { CheckCircle2, XCircle } from 'lucide-react'
import { DoDontItem } from '@/lib/data/brand-hub'
import { cn } from '@/lib/utils'

interface DoDontCardProps {
  item: DoDontItem
  className?: string
}

export function DoDontCard({ item, className }: DoDontCardProps) {
  // Render visual mock representation of the mistake based on visualType
  const renderVisual = (isDont: boolean) => {
    if (!isDont) {
      // Clean, correct approved horizontal logo
      return (
        <div className="w-full h-36 bg-slate-50/80 rounded-xl flex items-center justify-center p-4 border border-slate-100 relative overflow-hidden">
          <div className="relative w-48 h-12">
            <Image
              src="/brand/logos/peers-global-horizontal-transparent.png"
              alt="Peers Global Approved Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )
    }

    // Render corresponding mistake
    switch (item.visualType) {
      case 'stretch':
        return (
          <div className="w-full h-36 bg-rose-50/40 rounded-xl flex items-center justify-center p-4 border border-rose-100 relative overflow-hidden">
            <div className="relative w-56 h-8 scale-x-140 scale-y-75">
              <Image
                src="/brand/logos/peers-global-horizontal-transparent.png"
                alt="Distorted Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-rose-600 bg-white/90 px-2 py-0.5 rounded shadow-2xs border border-rose-200">
                Distorted / Squeezed
              </span>
            </div>
          </div>
        )
      case 'color':
        return (
          <div className="w-full h-36 bg-rose-50/40 rounded-xl flex items-center justify-center p-4 border border-rose-100 relative overflow-hidden">
            <div className="relative w-48 h-12 hue-rotate-180 brightness-90 saturate-200">
              <Image
                src="/brand/logos/peers-global-horizontal-transparent.png"
                alt="Recolored Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-rose-600 bg-white/90 px-2 py-0.5 rounded shadow-2xs border border-rose-200">
                Unapproved Colors
              </span>
            </div>
          </div>
        )
      case 'shadow':
        return (
          <div className="w-full h-36 bg-rose-50/40 rounded-xl flex items-center justify-center p-4 border border-rose-100 relative overflow-hidden">
            <div className="relative w-48 h-12 [filter:drop-shadow(6px_8px_4px_rgba(0,0,0,0.6))]">
              <Image
                src="/brand/logos/peers-global-horizontal-transparent.png"
                alt="Drop Shadow Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-rose-600 bg-white/90 px-2 py-0.5 rounded shadow-2xs border border-rose-200">
                Heavy Drop Shadow
              </span>
            </div>
          </div>
        )
      case 'rotate':
        return (
          <div className="w-full h-36 bg-rose-50/40 rounded-xl flex items-center justify-center p-4 border border-rose-100 relative overflow-hidden">
            <div className="relative w-44 h-12 -rotate-12">
              <Image
                src="/brand/logos/peers-global-horizontal-transparent.png"
                alt="Rotated Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-rose-600 bg-white/90 px-2 py-0.5 rounded shadow-2xs border border-rose-200">
                Angled / Tilted
              </span>
            </div>
          </div>
        )
      case 'contrast':
        return (
          <div className="w-full h-36 bg-gradient-to-r from-blue-700 via-indigo-900 to-purple-800 rounded-xl flex items-center justify-center p-4 border border-rose-100 relative overflow-hidden">
            <div className="relative w-48 h-12 opacity-80 mix-blend-multiply">
              <Image
                src="/brand/logos/peers-global-horizontal.png"
                alt="Low Contrast Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-rose-700 bg-white/95 px-2 py-0.5 rounded shadow-2xs border border-rose-200">
                Low Contrast / Clashing BG
              </span>
            </div>
          </div>
        )
      case 'crop':
        return (
          <div className="w-full h-36 bg-rose-50/40 rounded-xl flex items-center justify-center p-4 border border-rose-100 relative overflow-hidden">
            <div className="relative w-48 h-12 overflow-hidden [clip-path:inset(0px_0px_14px_0px)]">
              <Image
                src="/brand/logos/peers-global-horizontal-transparent.png"
                alt="Cropped Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-rose-600 bg-white/90 px-2 py-0.5 rounded shadow-2xs border border-rose-200">
                Cropped Tagline / Emblem
              </span>
            </div>
          </div>
        )
      case 'size':
        return (
          <div className="w-full h-36 bg-rose-50/40 rounded-xl flex items-center justify-center p-4 border border-rose-100 relative overflow-hidden">
            <div className="relative w-12 h-3 opacity-60">
              <Image
                src="/brand/logos/peers-global-horizontal-transparent.png"
                alt="Below Min Size"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-rose-600 bg-white/90 px-2 py-0.5 rounded shadow-2xs border border-rose-200">
                &lt; 90px (Illegible)
              </span>
            </div>
          </div>
        )
      case 'font':
        return (
          <div className="w-full h-36 bg-rose-50/40 rounded-xl flex flex-col items-center justify-center p-4 border border-rose-100 relative overflow-hidden">
            <p className="font-serif italic font-bold text-xl text-blue-700 tracking-widest">
              PEERS GLOBAL
            </p>
            <p className="text-[9px] uppercase font-mono text-slate-500">Community of Collaboration</p>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-rose-600 bg-white/90 px-2 py-0.5 rounded shadow-2xs border border-rose-200">
                Retyped with Foreign Font
              </span>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all',
        className
      )}
    >
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div>
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest brand-gradient-text block mb-0.5">
            {item.category}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-poppins">{item.title}</h3>
        </div>
      </div>

      {/* Side-by-Side Visual Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100">
        {/* DO Side */}
        <div className="p-4 sm:p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>DO</span>
            </div>
            {renderVisual(false)}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">{item.doRule}</p>
        </div>

        {/* DON'T Side */}
        <div className="p-4 sm:p-5 flex flex-col justify-between space-y-4 bg-rose-50/20">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>DON&apos;T</span>
            </div>
            {renderVisual(true)}
          </div>
          <p className="text-xs sm:text-sm text-rose-900 leading-relaxed font-medium">{item.dontRule}</p>
        </div>
      </div>

      {/* Explanation Footer */}
      <div className="p-4 bg-slate-50/70 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
        <span className="font-semibold text-slate-800">Why this matters: </span>
        {item.explanation}
      </div>
    </div>
  )
}
