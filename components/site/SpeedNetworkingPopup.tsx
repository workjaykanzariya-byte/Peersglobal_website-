'use client'

import React, { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { handleSmartAppDownload } from '@/lib/utils/app-link'
import { SITE } from '@/lib/data/site'

const STORAGE_KEY = 'pg_sn_popup_dismissed'

export function SpeedNetworkingPopup() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const shouldSuppress =
    !pathname ||
    pathname.startsWith('/candidate/') ||
    pathname.startsWith('/leadership/jury') ||
    pathname.startsWith('/leadership/juror') ||
    pathname.startsWith('/admin')

  useEffect(() => {
    if (shouldSuppress) return
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === '1') return
    } catch {}

    const timer = window.setTimeout(() => {
      setOpen(true)
    }, 2000)

    return () => window.clearTimeout(timer)
  }, [shouldSuppress])

  const dismiss = () => {
    setOpen(false)
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {}
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  if (!open || shouldSuppress) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Speed Networking — Free, Live Every Thursday"
      onClick={dismiss}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-5 sm:p-8 animate-in fade-in duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-fit max-w-[86vw] md:w-full md:max-w-3xl lg:max-w-4xl rounded-3xl p-[1.5px] bg-gradient-to-r from-[#1D4ED8] via-[#6366F1] to-[#E11D48] shadow-[0_24px_70px_rgba(2,8,23,0.65)] animate-in zoom-in-95 duration-300"
      >
        {/* High-contrast Close Button outside top-right corner */}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close popup"
          className="absolute -top-3.5 -right-3.5 sm:-top-4 sm:-right-4 z-30 size-9 sm:size-10 rounded-full bg-slate-950/90 hover:bg-slate-950 text-white border border-white/30 backdrop-blur-md flex items-center justify-center shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer group"
        >
          <X className="size-4.5 stroke-[2.5] group-hover:rotate-90 transition-transform duration-200" />
        </button>

        <div className="relative overflow-hidden rounded-[22.5px] bg-[#040F24]">

          {/* Clickable Banner -> Smart App / Store Download */}
          <a
            href={SITE.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              handleSmartAppDownload(e, 'peersunity://speed-collaboration')
              dismiss()
            }}
            className="block focus:outline-none cursor-pointer"
          >
            {/* Desktop Banner (Landscape) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/speed-networking-popup-desktop.jpg"
              alt="Peers Global Speed Networking — Free, Live Every Thursday. Meet your next customer, partner or investor on a video call."
              className="hidden md:block w-full h-auto max-h-[85vh] object-contain"
            />

            {/* Mobile Banner (Portrait) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/speed-networking-popup-mobile.jpg"
              alt="Peers Global Speed Networking — Free, Live Every Thursday. Meet your next customer, partner or investor on a video call."
              className="block md:hidden w-auto h-auto max-w-[calc(92vw-3px)] max-h-[84dvh] object-contain"
            />
          </a>
        </div>
      </div>
    </div>
  )
}
