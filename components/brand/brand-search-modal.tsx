'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, ArrowRight, CornerDownLeft, Sparkles, FileText, Download, Palette, Type } from 'lucide-react'
import { BRAND_SEARCH_INDEX, SearchIndexEntry } from '@/lib/data/brand-hub'
import { cn } from '@/lib/utils'

interface BrandSearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function BrandSearchModal({ isOpen, onClose }: BrandSearchModalProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchIndexEntry[]>(BRAND_SEARCH_INDEX)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
      setQuery('')
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Keyboard shortcut listener (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (isOpen) onClose()
        else {
          // Open handled by parent or custom event
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Filter results
  useEffect(() => {
    if (!query.trim()) {
      setResults(BRAND_SEARCH_INDEX.slice(0, 8))
      return
    }

    const q = query.toLowerCase()
    const filtered = BRAND_SEARCH_INDEX.filter((item) => {
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      )
    })
    setResults(filtered)
  }, [query])

  if (!isOpen) return null

  const handleSelect = (href: string) => {
    onClose()
    router.push(href)
  }

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'visual identity':
        return <Palette className="w-4 h-4 text-indigo-500" />
      case 'typography':
        return <Type className="w-4 h-4 text-blue-500" />
      case 'resources':
        return <Download className="w-4 h-4 text-emerald-500" />
      default:
        return <FileText className="w-4 h-4 text-slate-400" />
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 bg-slate-50/50">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guidelines, colors, logos, rules, assets... (e.g. Poppins, #1E4ED8, PNG)"
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-200/60"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 rounded shadow-2xs">
            ESC
          </kbd>
        </div>

        {/* Results Container */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1 divide-y divide-slate-50">
          {results.length === 0 ? (
            <div className="py-12 text-center">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-700">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-slate-400 mt-1">Try searching for &quot;Logo&quot;, &quot;Blue&quot;, &quot;Poppins&quot;, or &quot;Downloads&quot;</p>
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.href}
                onClick={() => handleSelect(item.href)}
                className="w-full text-left p-3 rounded-xl hover:bg-blue-50/80 transition-all flex items-start justify-between gap-3 group focus:outline-none focus:bg-blue-50/80"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-white flex items-center justify-center shrink-0 border border-slate-200/50 group-hover:border-blue-200 transition-colors mt-0.5">
                    {getCategoryIcon(item.category)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 group-hover:text-blue-600 transition-colors">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{item.snippet}</p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center text-slate-300 group-hover:text-blue-600 transition-colors pt-2">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <CornerDownLeft className="w-3 h-3 text-slate-400" /> to select
            </span>
            <span className="hidden sm:inline">Use ↑ ↓ to navigate</span>
          </div>
          <span>Peers Global Brand Documentation</span>
        </div>
      </div>
    </div>
  )
}
