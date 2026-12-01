'use client'

import React, { useEffect, useState } from 'react'
import { AlignLeft, ArrowUp, Download } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export interface TocItem {
  id: string
  title: string
  level?: 2 | 3
}

interface BrandTableOfContentsProps {
  items: TocItem[]
  className?: string
}

export function BrandTableOfContents({ items, className }: BrandTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '')

  useEffect(() => {
    if (items.length === 0) return

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160

      for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i]
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= scrollPosition) {
          setActiveId(item.id)
          return
        }
      }

      if (items[0]) {
        setActiveId(items[0].id)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [items])

  if (!items || items.length === 0) return null

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <aside
      className={cn(
        'w-60 xl:w-64 shrink-0 py-6 pr-4 hidden lg:block sticky top-32 sm:top-[136px] self-start max-h-[calc(100vh-9rem)] overflow-y-auto select-none scrollbar-thin',
        className
      )}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 pb-2 border-b border-slate-100">
          <AlignLeft className="w-3.5 h-3.5 text-blue-600" />
          <span>On this page</span>
        </div>

        <nav className="space-y-1">
          {items.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  'block text-xs py-1.5 transition-all leading-normal rounded-md',
                  item.level === 3 ? 'pl-6' : 'pl-2',
                  isActive
                    ? 'font-semibold text-blue-700 bg-blue-50/70 border-l-2 border-blue-600'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-l-2 border-transparent'
                )}
              >
                {item.title}
              </a>
            )
          })}
        </nav>

        <div className="pt-4 border-t border-slate-100 space-y-2">
          <Link
            href="/brand/assets"
            className="flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors p-1.5 rounded-lg hover:bg-slate-50"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>Download Brand Assets</span>
          </Link>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors p-1.5 rounded-lg hover:bg-slate-50 w-full text-left"
          >
            <ArrowUp className="w-3.5 h-3.5 text-slate-400" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </aside>
  )
}
