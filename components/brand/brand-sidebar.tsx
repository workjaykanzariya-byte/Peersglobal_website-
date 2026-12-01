'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Compass,
  FileText,
  Palette,
  Type,
  ShieldAlert,
  DownloadCloud,
  ChevronRight,
  ExternalLink,
  BookOpen,
} from 'lucide-react'
import { BRAND_NAV } from '@/lib/data/brand-hub'
import { cn } from '@/lib/utils'

interface BrandSidebarProps {
  onCloseMobile?: () => void
  className?: string
}

const SECTION_ICONS: Record<string, React.ElementType> = {
  overview: Compass,
  identity: BookOpen,
  visual: Palette,
  governance: ShieldAlert,
  resources: DownloadCloud,
}

export function BrandSidebar({ onCloseMobile, className }: BrandSidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'w-64 sm:w-72 shrink-0 flex flex-col justify-between h-full bg-white/95 border-r border-slate-200/80 backdrop-blur-md select-none',
        className
      )}
    >
      {/* Navigation Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-200">
        {BRAND_NAV.map((section) => {
          const Icon = SECTION_ICONS[section.slug] || FileText
          return (
            <div key={section.slug} className="space-y-1.5">
              <div className="flex items-center gap-2 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Icon className="w-3.5 h-3.5 text-slate-400" />
                <span>{section.title}</span>
              </div>

              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const itemPath = item.href.split('#')[0]
                  const isActive = pathname === itemPath

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobile}
                      className={cn(
                        'group flex items-center justify-between px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all',
                        isActive
                          ? 'bg-blue-50/80 text-blue-700 font-semibold shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      )}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span
                          className={cn(
                            'w-1.5 h-1.5 rounded-full transition-all',
                            isActive ? 'bg-blue-600 scale-125' : 'bg-transparent group-hover:bg-slate-300'
                          )}
                        />
                        <span className="truncate">{item.title}</span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer / Quick Resource Link */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/60">
        <Link
          href="/brand/assets"
          onClick={onCloseMobile}
          className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs hover:border-blue-300 hover:shadow-sm transition-all group"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <DownloadCloud className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                Asset Library
              </p>
              <p className="text-[10px] text-slate-500">Logos, Vectors & Kit</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </Link>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 px-1">
          <span>Version 1.1</span>
          <span className="flex items-center gap-1 text-slate-500 hover:text-blue-600">
            <Link href="https://peersglobal.com" target="_blank" className="flex items-center gap-0.5">
              peersglobal.com <ExternalLink className="w-2.5 h-2.5" />
            </Link>
          </span>
        </div>
      </div>
    </aside>
  )
}
