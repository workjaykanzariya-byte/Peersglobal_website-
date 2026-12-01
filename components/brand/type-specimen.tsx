'use client'

import React, { useState } from 'react'
import { Type, Sliders, RotateCcw } from 'lucide-react'
import { TYPOGRAPHY_SPECS, TypographySpec } from '@/lib/data/brand-hub'
import { cn } from '@/lib/utils'

export function TypeSpecimen() {
  const [selectedFont, setSelectedFont] = useState<'Poppins' | 'Montserrat'>('Poppins')
  const [customText, setCustomText] = useState(
    'Peers are Partners in Business & Friends in Life.'
  )
  const [fontSize, setFontSize] = useState<number>(36)

  const defaultText = 'Peers are Partners in Business & Friends in Life.'

  return (
    <div className="space-y-8">
      {/* Interactive Testing Sandbox */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 font-poppins flex items-center gap-2">
              <Type className="w-5 h-5 text-blue-600" />
              <span>Interactive Type Tester</span>
            </h3>
            <p className="text-xs text-slate-500">Preview real-time rendering in Poppins and Montserrat</p>
          </div>

          {/* Font Toggle Buttons */}
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setSelectedFont('Poppins')}
              className={cn(
                'px-3 py-1.5 text-xs font-semibold rounded-lg transition-all',
                selectedFont === 'Poppins'
                  ? 'bg-white text-blue-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              Poppins (Primary)
            </button>
            <button
              onClick={() => setSelectedFont('Montserrat')}
              className={cn(
                'px-3 py-1.5 text-xs font-semibold rounded-lg transition-all',
                selectedFont === 'Montserrat'
                  ? 'bg-white text-blue-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              Montserrat (Subtitle)
            </button>
          </div>
        </div>

        {/* Controls: Size slider & Reset */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50 p-3.5 rounded-xl text-xs text-slate-600">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Sliders className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="font-semibold text-slate-700">Size: {fontSize}px</span>
            <input
              type="range"
              min="16"
              max="72"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-36 accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => {
                setCustomText(defaultText)
                setFontSize(36)
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 text-slate-500 hover:text-slate-800 bg-white border border-slate-200 rounded-lg shadow-2xs transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Custom Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Editable Preview Text
          </label>
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            className="w-full px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600"
            placeholder="Type your own headline or sentence here..."
          />
        </div>

        {/* Live Font Render Canvas */}
        <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-50/50 to-white border border-slate-100 min-h-[160px] flex items-center justify-center overflow-x-auto">
          <p
            style={{
              fontSize: `${fontSize}px`,
              lineHeight: 1.25,
            }}
            className={cn(
              'text-slate-900 transition-all font-bold tracking-tight text-center break-words max-w-full',
              selectedFont === 'Poppins' ? 'font-poppins' : 'font-montserrat font-semibold'
            )}
          >
            {customText || 'Type something above...'}
          </p>
        </div>
      </div>

      {/* Structured Typography Hierarchy Spec Table */}
      <div className="space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 font-poppins">
          Official Type Hierarchy & Scale
        </h3>

        <div className="space-y-3">
          {TYPOGRAPHY_SPECS.map((spec) => (
            <div
              key={spec.role}
              className="bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-xs hover:border-blue-200 transition-all space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md">
                    {spec.role}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 font-mono">
                    &lt;{spec.element}&gt;
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
                  <span>
                    <strong>Font:</strong> {spec.fontFamily}
                  </span>
                  <span>
                    <strong>Weight:</strong> {spec.weight}
                  </span>
                  <span>
                    <strong>Size:</strong> {spec.sizePt} ({spec.sizePx})
                  </span>
                </div>
              </div>

              {/* Sample Render */}
              <div className="py-1">
                <p
                  className={cn(
                    'text-slate-900 font-medium',
                    spec.fontFamily === 'Poppins' ? 'font-poppins' : 'font-montserrat',
                    spec.role === 'Hero Display' && 'text-2xl sm:text-3xl font-bold leading-tight',
                    spec.role === 'Primary Section Heading' && 'text-xl sm:text-2xl font-bold leading-snug',
                    spec.role === 'Subtitle / Eyebrow' && 'text-sm font-semibold tracking-wider uppercase text-blue-600',
                    spec.role === 'Section Header & Subheading' && 'text-base sm:text-lg font-semibold leading-normal',
                    spec.role === 'Body Copy & Descriptions' && 'text-sm leading-relaxed text-slate-600'
                  )}
                >
                  {spec.exampleText}
                </p>
              </div>

              {/* Usage Notes */}
              <p className="text-[11px] text-slate-500 italic">
                <strong>Recommended Usage:</strong> {spec.usageNotes}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
