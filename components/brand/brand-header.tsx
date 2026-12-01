'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Download, ChevronRight, Home } from 'lucide-react'
import { BRAND_NAV } from '@/lib/data/brand-hub'

interface BrandHeaderProps {
  onOpenMobileSidebar: () => void
}

export function BrandHeader({ onOpenMobileSidebar }: BrandHeaderProps) {
  const pathname = usePathname()

  // Find active item and section
  let currentSection = 'Overview'
  let currentTitle = 'Brand Hub'

  for (const section of BRAND_NAV) {
    for (const item of section.items) {
      if (item.href.split('#')[0] === pathname) {
        currentSection = section.title
        currentTitle = item.title
        break
      }
    }
  }

  return (
    <header className="sticky top-16 sm:top-20 z-30 w-full h-14 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Menu Toggle + Breadcrumbs */}
      <div className="flex items-center gap-3 truncate">
        <button
          onClick={onOpenMobileSidebar}
          aria-label="Open documentation navigation"
          className="lg:hidden p-1.5 -ml-1 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumb path */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
          <Link
            href="/"
            className="hover:text-slate-800 transition-colors flex items-center gap-1 shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
          <Link
            href="/brand"
            className="hover:text-slate-800 transition-colors shrink-0"
          >
            Brand Hub
          </Link>
          {pathname !== '/brand' && (
            <>
              <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
              <span className="hidden md:inline text-slate-400 shrink-0">{currentSection}</span>
              <ChevronRight className="hidden md:inline w-3 h-3 text-slate-300 shrink-0" />
              <span className="font-semibold text-slate-900 truncate">{currentTitle}</span>
            </>
          )}
        </nav>
      </div>

      {/* Right: Assets Shortcut */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <Link
          href="/brand/assets"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100/80 border border-blue-200 rounded-lg transition-colors shadow-2xs"
        >
          <Download className="w-3.5 h-3.5 text-blue-700" />
          <span className="hidden sm:inline">Assets</span>
        </Link>
      </div>
    </header>
  )
}
