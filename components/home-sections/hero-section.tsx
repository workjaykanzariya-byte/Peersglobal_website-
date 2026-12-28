'use client'

import React from 'react'
import Link from 'next/link'
import { EcosystemStatsBar } from '@/components/common/ecosystem-stats-bar'
import { ArrowRight } from 'lucide-react'

import { GalaxyButton } from '@/components/ui/galaxy-button'

export function HeroSection() {
  return (
    <section className="fd-hero">
      <video
        className="fd-hero__video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/videos/homepage-hero-bg-poster.jpg"
        aria-hidden="true"
        tabIndex={-1}
        src="/videos/homepage-hero-bg.mp4"
      />
      <div className="fd-hero__scrim" aria-hidden="true"></div>

      <div className="fd-hero__inner">
        <div className="fd-hero__wrapper !max-w-3xl">
          <div className="fd-hero__stack">
            <div className="fd-hero__group">
              <h1 className="fd-hero__headline !text-3xl sm:!text-5xl lg:!text-[52px] !leading-[1.14] font-semibold tracking-tight text-white">
                <span className="brand-gradient-text">Welcome</span> to Peer Advisory Community
              </h1>

              <p className="fd-hero__sub !text-base sm:!text-xl text-slate-200 font-normal !leading-relaxed">
                World&apos;s First Community of Collaboration
                <br />
                Designed in Bharat, Built for the World
              </p>

              <p className="text-sm sm:text-base text-white/95 font-medium italic border-l-2 border-[#E11D48] pl-3 py-0.5">
                Peers are Partners in Business and Friends in Life.
              </p>

              <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed font-normal max-w-2xl pt-1">
                You don&apos;t have to figure out everything alone. You don&apos;t have to know everyone. And you don&apos;t have to arrive with everything already figured out. You simply need to be ready to grow, contribute and build meaningful relationships with people who are on their own entrepreneurial journeys.
              </p>
            </div>

            <div className="fd-hero__cta flex flex-wrap items-center gap-3.5">
              <GalaxyButton
                href="https://unity.peersglobal.com/share?type=explore_circles"
                target="_blank"
                rel="noopener noreferrer"
                variant="white-gradient"
                size="lg"
                className="text-xs sm:text-sm font-bold"
              >
                FIND YOUR CIRCLE
              </GalaxyButton>
              <GalaxyButton
                href="https://unity.peersglobal.com/share?type=membership"
                target="_blank"
                rel="noopener noreferrer"
                variant="gradient-white"
                size="lg"
                className="text-xs sm:text-sm font-bold"
              >
                APPLY FOR MEMBERSHIP
              </GalaxyButton>
            </div>
          </div>
        </div>
        <div className="w-full max-w-7xl mt-8">
          <EcosystemStatsBar className="!mt-0" />
        </div>
      </div>
    </section>
  )
}
