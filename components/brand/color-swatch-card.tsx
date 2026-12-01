'use client'

import React, { useState } from 'react'
import { Check, Copy, Info } from 'lucide-react'
import { BrandColor } from '@/lib/data/brand-hub'
import { cn } from '@/lib/utils'

interface ColorSwatchCardProps {
  color: BrandColor
  className?: string
}

export function ColorSwatchCard({ color, className }: ColorSwatchCardProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => {
      setCopiedKey(null)
    }, 2000)
  }

  return (
    <div
      className={cn(
        'group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col',
        className
      )}
    >
      {/* Visual Color Block */}
      <div
        className={cn(
          'h-32 sm:h-36 w-full relative p-4 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.01] border-b',
          color.hex.toLowerCase() === '#ffffff' ? 'border-slate-200' : 'border-transparent'
        )}
        style={{ backgroundColor: color.hex }}
      >
        {/* Top Eyebrow (No rounded pill badge) */}
        <div className="flex items-center justify-between">
          <span
            className={cn(
              'text-[10px] sm:text-[11px] font-bold uppercase tracking-widest',
              color.textLight ? 'text-white/90' : 'text-slate-700'
            )}
            title={color.role}
          >
            {color.role}
          </span>
        </div>

        {/* Bottom Color Name + Quick HEX */}
        <div className="flex items-end justify-between gap-2">
          <h4
            className={cn(
              'text-base sm:text-lg font-bold font-poppins tracking-tight',
              color.textLight ? 'text-white' : 'text-slate-900'
            )}
          >
            {color.name}
          </h4>
          <span
            className={cn(
              'text-xs font-mono font-medium opacity-85 shrink-0',
              color.textLight ? 'text-white' : 'text-slate-600'
            )}
          >
            {color.hex}
          </span>
        </div>
      </div>

      {/* Codes & Values Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2 text-xs">
          {/* HEX Row */}
          <button
            type="button"
            onClick={() => copyToClipboard(color.hex, 'hex')}
            title="Click to copy HEX"
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50/80 border border-slate-200/70 hover:border-blue-300 transition-all text-left group/hex cursor-pointer select-none"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover/hex:text-blue-600 transition-colors w-12 shrink-0">
                HEX
              </span>
              <span className="font-mono font-semibold text-xs text-slate-800 group-hover/hex:text-blue-700 break-words">
                {color.hex}
              </span>
            </div>
            <div className="shrink-0 p-1.5 rounded-lg bg-white border border-slate-200/90 text-slate-600 group-hover/hex:text-blue-600 group-hover/hex:border-blue-200 shadow-2xs transition-colors">
              {copiedKey === 'hex' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-600 group-hover/hex:text-blue-600" strokeWidth={2.2} />
              )}
            </div>
          </button>

          {/* RGB Row */}
          <button
            type="button"
            onClick={() => copyToClipboard(`rgb(${color.rgb})`, 'rgb')}
            title="Click to copy RGB"
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50/80 border border-slate-200/70 hover:border-blue-300 transition-all text-left group/rgb cursor-pointer select-none"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover/rgb:text-blue-600 transition-colors w-12 shrink-0">
                RGB
              </span>
              <span className="font-mono font-semibold text-xs text-slate-800 group-hover/rgb:text-blue-700 break-words">
                {color.rgb}
              </span>
            </div>
            <div className="shrink-0 p-1.5 rounded-lg bg-white border border-slate-200/90 text-slate-600 group-hover/rgb:text-blue-600 group-hover/rgb:border-blue-200 shadow-2xs transition-colors">
              {copiedKey === 'rgb' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-600 group-hover/rgb:text-blue-600" strokeWidth={2.2} />
              )}
            </div>
          </button>

          {/* CMYK Row */}
          <button
            type="button"
            onClick={() => copyToClipboard(color.cmyk, 'cmyk')}
            title="Click to copy CMYK"
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50/80 border border-slate-200/70 hover:border-blue-300 transition-all text-left group/cmyk cursor-pointer select-none"
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover/cmyk:text-blue-600 transition-colors w-12 shrink-0">
                CMYK
              </span>
              <span className="font-mono font-semibold text-[11px] sm:text-xs text-slate-800 group-hover/cmyk:text-blue-700 break-words">
                {color.cmyk}
              </span>
            </div>
            <div className="shrink-0 p-1.5 rounded-lg bg-white border border-slate-200/90 text-slate-600 group-hover/cmyk:text-blue-600 group-hover/cmyk:border-blue-200 shadow-2xs transition-colors">
              {copiedKey === 'cmyk' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-600 group-hover/cmyk:text-blue-600" strokeWidth={2.2} />
              )}
            </div>
          </button>

          {/* Pantone Row (if present) */}
          {color.pantone && (
            <button
              type="button"
              onClick={() => copyToClipboard(color.pantone!, 'pantone')}
              title="Click to copy Pantone"
              className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50/80 border border-slate-200/70 hover:border-blue-300 transition-all text-left group/pantone cursor-pointer select-none"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover/pantone:text-blue-600 transition-colors w-12 shrink-0">
                  PANTONE
                </span>
                <span className="font-mono font-semibold text-xs text-slate-800 group-hover/pantone:text-blue-700 break-words">
                  {color.pantone}
                </span>
              </div>
              <div className="shrink-0 p-1.5 rounded-lg bg-white border border-slate-200/90 text-slate-600 group-hover/pantone:text-blue-600 group-hover/pantone:border-blue-200 shadow-2xs transition-colors">
                {copiedKey === 'pantone' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-slate-600 group-hover/pantone:text-blue-600" strokeWidth={2.2} />
                )}
              </div>
            </button>
          )}
        </div>

        {/* Usage description */}
        <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
          <p className="font-semibold text-slate-800 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>Usage Guidelines</span>
          </p>
          <p className="text-[11px] text-slate-500 leading-relaxed">{color.usage}</p>
        </div>
      </div>
    </div>
  )
}
