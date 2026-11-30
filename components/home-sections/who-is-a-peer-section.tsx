'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { GlowCard } from '@/components/ui/glow-card'

export function WhoIsAPeerHomeSection() {
  const cards = [
    {
      letter: 'P',
      title: 'Personal Discipline',
      subtitle: 'Lead yourself first.',
      items: 'Disciplined, Self-controlled, Responsible',
    },
    {
      letter: 'E',
      title: 'Ever Learning',
      subtitle: 'Grow every day.',
      items: 'Purposeful, Humble learner, Courageous',
    },
    {
      letter: 'E',
      title: 'Ethical',
      subtitle: 'Be a person others can trust.',
      items: 'Honest, Reliable, Respectful',
    },
    {
      letter: 'R',
      title: 'Real Impact',
      subtitle: 'Help others grow.',
      items: 'Giver, Collaborative, Grateful',
    },
  ]

  return (
    <section className="relative w-full overflow-hidden bg-white text-slate-900 border-y border-slate-200/80 py-16 sm:py-20 lg:py-24">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-blue-100/30 via-indigo-50/20 to-rose-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header container */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text mb-4">
            WHO IS A PEER?
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold tracking-tight text-slate-900 leading-[1.2] mb-4">
            Membership is what you buy. Peer is what you become.
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            A Peer is an entrepreneur who leads themselves first, learns every day, does business the right way, and helps others grow.
          </p>
        </div>

        {/* 4 Cards: Desktop 4 in one row, Tablet/Mobile 2 by 2 or 1 column */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-12 sm:mb-14">
          {cards.map((card, idx) => (
            <GlowCard
              key={idx}
              as={Link}
              href="/who-is-a-peer#qualities"
              data-analytics={`home-peer-card-${card.letter}-${idx}`}
              borderRadius={24}
              className="cursor-pointer block rounded-3xl"
              innerClassName="p-6 sm:p-7 rounded-3xl bg-white h-full shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl sm:text-5xl font-black brand-gradient-text leading-none">
                    {card.letter}
                  </span>
                  <span className="text-xs font-mono font-bold tracking-widest uppercase brand-gradient-text">
                    Quality 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1 group-hover:text-[#1D4ED8] transition-colors">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm font-bold brand-gradient-text mb-3">
                  {card.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {card.items}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1D4ED8] opacity-80 group-hover:opacity-100 transition-opacity">
                <span>Explore quality</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Closing question & CTA buttons */}
        <div className="text-center space-y-5">
          <p className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Are you already a Peer at heart?
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1">
            <GalaxyButton
              href="/who-is-a-peer"
              data-analytics="home-see-who-is-a-peer"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto uppercase tracking-wide font-bold"
            >
              SEE WHO IS A PEER
            </GalaxyButton>
            <GalaxyButton
              href="https://peersunity.com/share?type=verify_and_enter"
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="home-become-a-peer"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto uppercase tracking-wide font-bold"
            >
              BECOME A PEER
            </GalaxyButton>
          </div>
        </div>
      </div>
    </section>
  )
}
