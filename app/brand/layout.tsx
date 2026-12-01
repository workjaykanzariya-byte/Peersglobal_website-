'use client'

import React, { useState } from 'react'
import { BrandSidebar } from '@/components/brand/brand-sidebar'
import { BrandHeader } from '@/components/brand/brand-header'
import { X } from 'lucide-react'

export default function BrandLayout({ children }: { children: React.ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50/60 font-sans text-slate-900 flex flex-col">
      {/* Global Brand Gradient Definition for SVG Lucide Icons */}
      <svg width="0" height="0" className="absolute pointer-events-none -z-50" aria-hidden="true">
        <defs>
          <linearGradient id="brandIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main Documentation Container aligned with SiteHeader max-w-[1640px] */}
      <div className="flex-1 max-w-[1640px] w-full mx-auto px-3 sm:px-6 lg:px-8 flex flex-col lg:flex-row relative">
        {/* Desktop Sticky Left Sidebar (positioned cleanly below SiteHeader top-16 sm:top-20) */}
        <div className="hidden lg:block sticky top-16 sm:top-20 h-[calc(100vh-4rem)] sm:h-[calc(100vh-5rem)] z-20 shrink-0">
          <BrandSidebar />
        </div>

        {/* Mobile Drawer Sheet */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity animate-in fade-in"
              onClick={() => setMobileSidebarOpen(false)}
            />

            {/* Slide-out Sidebar Panel */}
            <div className="relative w-72 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="absolute top-4 right-3 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
              <BrandSidebar onCloseMobile={() => setMobileSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* Central Viewport & Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-white lg:border-r border-slate-200/80 shadow-2xs">
          {/* Top Brand Sub-Header (sticks right below SiteHeader) */}
          <BrandHeader
            onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          />

          {/* Children (Page Content) */}
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  )
}
