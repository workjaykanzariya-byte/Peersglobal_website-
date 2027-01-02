'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { FloatingWhatsApp } from '@/components/site/FloatingWhatsApp'
import { SpeedNetworkingPopup } from '@/components/site/SpeedNetworkingPopup'
import { GlobalAppLinkInterceptor } from '@/components/site/global-app-link-interceptor'
import { AnimatedBorderSync } from '@/components/site/animated-border-sync'

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isStandalonePage =
    pathname?.startsWith('/candidate/votes') ||
    pathname?.startsWith('/candidate/results') ||
    pathname?.startsWith('/peer-regestration-details')

  if (isStandalonePage) {
    return (
      <main id="main" className="min-h-screen bg-slate-50 text-slate-900">
        <GlobalAppLinkInterceptor />
        <AnimatedBorderSync />
        {children}
      </main>
    )
  }

  return (
    <>
      <GlobalAppLinkInterceptor />
      <AnimatedBorderSync />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <FloatingWhatsApp />
      <SpeedNetworkingPopup />
    </>
  )
}
