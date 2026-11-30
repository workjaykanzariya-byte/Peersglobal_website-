'use client'

import React from 'react'
import Link from 'next/link'
import {
  Check,
  Download,
  Share2,
  ArrowRight,
  Clock,
  Sparkles,
  Shield,
  Heart,
  ChevronRight,
  ExternalLink,
} from 'lucide-react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { GlowCard } from '@/components/ui/glow-card'
import { SectionDailyDiscipline } from '@/components/peer/section-daily-discipline'

export function WhoIsAPeerClient() {
  const handleScrollToQualities = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById('qualities')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const whatsappMessage = encodeURIComponent(
    'Which quality of a Peer will you practise for 30 days? Read: https://peersglobal.com/who-is-a-peer'
  )

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-rose-100 selection:text-[#E11D48]">
      {/* ── Breadcrumb Bar ── */}
      <div className="border-b border-slate-200/80 bg-white/95 backdrop-blur-md sticky top-16 sm:top-20 z-20 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <Link href="/" className="hover:text-[#1D4ED8] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link href="/the-idea" className="hover:text-[#1D4ED8] transition-colors">
              Our World
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="font-bold brand-gradient-text">Who Is a Peer?</span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest brand-gradient-text">
              Peer Identity
            </span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          BLOCK 1: HERO
          ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/60 border-b border-slate-200/80 py-16 sm:py-20 lg:py-24">
        {/* Subtle background ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-100/50 via-indigo-50/40 to-rose-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          {/* Eyebrow matching Leadership Pathway standard */}
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text mb-4">
            WHO IS A PEER
          </p>

          {/* Main heading (H1) */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12] mb-4">
            Who Is a Peer?
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl lg:text-2xl font-medium text-slate-600 max-w-3xl leading-relaxed mb-8">
            The character, discipline and promise of an entrepreneur who keeps growing
          </p>

          {/* Definition (large) - Critical line: must be prominent and easily visible */}
          <div className="w-full max-w-3xl rounded-2xl bg-white p-6 sm:p-8 lg:p-10 border border-blue-200/90 shadow-[0_12px_40px_rgba(29,78,216,0.08)] ring-1 ring-blue-500/10 mb-10 text-left sm:text-center transition-all hover:shadow-[0_16px_48px_rgba(29,78,216,0.12)]">
            <p className="text-lg sm:text-2xl lg:text-[26px] font-bold text-slate-900 leading-snug sm:leading-relaxed">
              &ldquo;A Peer is an entrepreneur who leads themselves first, learns every day, does business the right way, and helps others grow.&rdquo;
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <GalaxyButton
              onClick={handleScrollToQualities}
              data-analytics="hero-see-12-qualities"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto uppercase tracking-wide font-bold"
            >
              SEE THE 12 QUALITIES
            </GalaxyButton>

            <GalaxyButton
              href="https://peersunity.com/share?type=verify_and_enter"
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="hero-become-a-peer"
              variant="transparent-light"
              size="lg"
              className="w-full sm:w-auto uppercase tracking-wide font-bold"
            >
              BECOME A PEER
            </GalaxyButton>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOCK 2: WHY IT STARTS WITH YOU
          ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Why it starts with you
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl mx-auto font-normal">
              Every entrepreneur wants a bigger business. But it is hard for a business to grow beyond the person leading it. Your habits shape your decisions. Your decisions shape your business. So before you ask your business to grow, grow yourself.
            </p>

            {/* Quote */}
            <div className="my-8 py-6 px-6 sm:px-10 rounded-2xl bg-gradient-to-r from-blue-50/70 via-slate-50 to-rose-50/40 border-l-4 border-[#1D4ED8] text-left sm:text-center shadow-2xs">
              <p className="text-lg sm:text-xl font-bold text-slate-900 italic">
                &ldquo;Work harder on yourself than you do on your job.&rdquo;
              </p>
              <p className="text-sm font-semibold text-slate-600 mt-2">
                – Jim Rohn
              </p>
            </div>

            {/* Closing line */}
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed pt-2">
              For an entrepreneur: build the person first. It gives the business a stronger base.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOCK 3: HOW A PEER GROWS
          ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text mb-4">
              GROWTH FRAMEWORK
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              How a Peer grows: LSR, with Learning first
            </h2>
          </div>

          {/* Three cards in a row on desktop, stacked in order 1, 2, 3 on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1: LEARNING */}
            <GlowCard borderRadius={24} innerClassName="p-7 sm:p-8 rounded-3xl bg-white h-full flex flex-col justify-between shadow-2xs">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest brand-gradient-text">
                    Step 01
                  </span>
                  <div className="size-10 rounded-xl bg-slate-50 font-black flex items-center justify-center text-lg border border-slate-200/80 group-hover:scale-110 transition-transform">
                    <span className="brand-gradient-text">L</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#1D4ED8] transition-colors">
                  1. LEARNING
                </h3>

                <p className="text-sm font-bold brand-gradient-text">
                  Grow yourself
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Mind, habits, skills and character.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100">
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                  Why first: you cannot give what you have not built.
                </p>
              </div>
            </GlowCard>

            {/* Card 2: SALES */}
            <GlowCard borderRadius={24} innerClassName="p-7 sm:p-8 rounded-3xl bg-white h-full flex flex-col justify-between shadow-2xs">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest brand-gradient-text">
                    Step 02
                  </span>
                  <div className="size-10 rounded-xl bg-slate-50 font-black flex items-center justify-center text-lg border border-slate-200/80 group-hover:scale-110 transition-transform">
                    <span className="brand-gradient-text">S</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#1D4ED8] transition-colors">
                  2. SALES
                </h3>

                <p className="text-sm font-bold brand-gradient-text">
                  Grow your business
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Discipline, follow-up and trust turn relationships into business.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100">
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                  Why second: capability and trust make selling stronger.
                </p>
              </div>
            </GlowCard>

            {/* Card 3: RESOURCES */}
            <GlowCard borderRadius={24} innerClassName="p-7 sm:p-8 rounded-3xl bg-white h-full flex flex-col justify-between shadow-2xs">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest brand-gradient-text">
                    Step 03
                  </span>
                  <div className="size-10 rounded-xl bg-slate-50 font-black flex items-center justify-center text-lg border border-slate-200/80 group-hover:scale-110 transition-transform">
                    <span className="brand-gradient-text">R</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#1D4ED8] transition-colors">
                  3. RESOURCES
                </h3>

                <p className="text-sm font-bold brand-gradient-text">
                  Grow beyond yourself
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Mentors, people, knowledge, tools, capital and visibility.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100">
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed italic bg-slate-50 p-3 rounded-xl border border-slate-100">
                  Why third: bigger resources need a person others can trust.
                </p>
              </div>
            </GlowCard>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOCK 4: THE 12 QUALITIES (ANCHOR: #qualities)
          ========================================================================= */}
      <section
        id="qualities"
        className="py-16 sm:py-20 lg:py-28 bg-white border-b border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-4">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text mb-4">
              CORE ATTRIBUTES
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              The 12 Qualities of a Peer
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-medium">
              Four letters. Twelve qualities. Easy to remember, and worth a lifetime of practice.
            </p>
          </div>

          {/* 4 Quality Groups: P, E, E, R - ALL 12 QUALITIES ALWAYS VISIBLE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* GROUP 1: P */}
            <GlowCard borderRadius={24} innerClassName="p-6 sm:p-8 lg:p-9 h-full flex flex-col justify-between bg-slate-50/90 rounded-3xl">
              <div>
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl sm:text-5xl font-black brand-gradient-text leading-none shrink-0 group-hover:scale-105 transition-transform">
                    P
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#1D4ED8] transition-colors">
                      PERSONAL DISCIPLINE
                    </h3>
                    <p className="text-sm font-bold brand-gradient-text mt-0.5">
                      Lead yourself first
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-slate-600 italic mb-6 bg-white p-3 rounded-xl border border-slate-200/80">
                  Why: If I cannot manage myself, I will struggle to lead a team or a business.
                </p>

                {/* Qualities 1, 2, 3 */}
                <div className="space-y-4">
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      1. Disciplined
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I keep my routine. I respect my time and yours.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      2. Self-controlled
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I manage my anger, words and habits, especially under pressure.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      3. Responsible
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I own my results. I do not hide behind the market, my team or my luck.
                    </p>
                  </div>
                </div>
              </div>
            </GlowCard>

            {/* GROUP 2: E */}
            <GlowCard borderRadius={24} innerClassName="p-6 sm:p-8 lg:p-9 h-full flex flex-col justify-between bg-slate-50/90 rounded-3xl">
              <div>
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl sm:text-5xl font-black brand-gradient-text leading-none shrink-0 group-hover:scale-105 transition-transform">
                    E
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#1D4ED8] transition-colors">
                      EVER LEARNING
                    </h3>
                    <p className="text-sm font-bold brand-gradient-text mt-0.5">
                      Grow every day
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-slate-600 italic mb-6 bg-white p-3 rounded-xl border border-slate-200/80">
                  Why: Business keeps changing. When I stop learning, I start falling behind.
                </p>

                {/* Qualities 4, 5, 6 */}
                <div className="space-y-4">
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      4. Purposeful
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I know why my business exists and whom it serves.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      5. Humble learner
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I ask, listen and accept feedback, whatever my age or turnover.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      6. Courageous
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I try new things. When I fail, I learn and rise again.
                    </p>
                  </div>
                </div>
              </div>
            </GlowCard>

            {/* GROUP 3: E */}
            <GlowCard borderRadius={24} innerClassName="p-6 sm:p-8 lg:p-9 h-full flex flex-col justify-between bg-slate-50/90 rounded-3xl">
              <div>
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl sm:text-5xl font-black brand-gradient-text leading-none shrink-0 group-hover:scale-105 transition-transform">
                    E
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#1D4ED8] transition-colors">
                      ETHICAL
                    </h3>
                    <p className="text-sm font-bold brand-gradient-text mt-0.5">
                      Be a person others can trust
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-slate-600 italic mb-6 bg-white p-3 rounded-xl border border-slate-200/80">
                  Why: Trust takes years to build. One wrong act can break it.
                </p>

                {/* Qualities 7, 8, 9 */}
                <div className="space-y-4">
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      7. Honest
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I speak the truth, even when it costs me.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      8. Reliable
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I keep my word. If I cannot, I say so early.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      9. Respectful
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I respect every person, their dignity and their confidence.
                    </p>
                  </div>
                </div>
              </div>
            </GlowCard>

            {/* GROUP 4: R */}
            <GlowCard borderRadius={24} innerClassName="p-6 sm:p-8 lg:p-9 h-full flex flex-col justify-between bg-slate-50/90 rounded-3xl">
              <div>
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl sm:text-5xl font-black brand-gradient-text leading-none shrink-0 group-hover:scale-105 transition-transform">
                    R
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#1D4ED8] transition-colors">
                      REAL IMPACT
                    </h3>
                    <p className="text-sm font-bold brand-gradient-text mt-0.5">
                      Help others grow
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-slate-600 italic mb-6 bg-white p-3 rounded-xl border border-slate-200/80">
                  Why: Success that stops with me is small. Success that lifts others becomes legacy.
                </p>

                {/* Qualities 10, 11, 12 */}
                <div className="space-y-4">
                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      10. Giver
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I look for ways to help before I ask for help.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      11. Collaborative
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I choose to grow with people, not at their cost.
                    </p>
                  </div>

                  <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <h4 className="text-base font-bold text-slate-900 mb-1">
                      12. Grateful
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      I thank people by name for what they did for me.
                    </p>
                  </div>
                </div>
              </div>
            </GlowCard>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOCK 5: DAILY DISCIPLINE (INTERACTIVE MOTION COMPONENT)
          ========================================================================= */}
      <SectionDailyDiscipline />

      {/* =========================================================================
          BLOCK 6: SELF-CONTROL AND ETIQUETTE
          ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text mb-4">
              BEHAVIOURAL STANDARD
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Self-control and etiquette: how people recognise a Peer
            </h2>
            <p className="text-sm sm:text-base font-semibold text-slate-600 italic">
              Why: people may forget what you sell. They remember how you behave.
            </p>
          </div>

          {/* Ten items with tick icon: Two columns on desktop, one column on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {[
              'I arrive on time, or early.',
              'I come prepared.',
              'I listen fully. No side talk.',
              'My phone stays away while someone is speaking.',
              'I follow up within 48 hours.',
              'I give an honest “no”, not a false “yes”.',
              'I disagree with respect. I never insult or shame.',
              'I do not speak ill of people behind their back.',
              'I never force my sale on anyone.',
              'I stay away from habits that harm my health, money or good name.',
            ].map((item, idx) => (
              <div
                key={idx}
                className="group flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-[#1D4ED8]/60 hover:shadow-md transition-all duration-300"
              >
                <div className="size-6 rounded-lg bg-white border border-slate-200/90 text-[#1D4ED8] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs group-hover:border-[#1D4ED8]/50 transition-colors">
                  <Check className="size-3.5 stroke-[3] text-[#1D4ED8]" />
                </div>
                <span className="text-sm sm:text-base font-medium text-slate-800 leading-snug group-hover:text-slate-950 transition-colors">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOCK 7: ETHICS (TABLE ON DESKTOP, CARDS ON MOBILE)
          ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text mb-4">
              ETHICAL FOUNDATIONS
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              My Ethics: Lines I Will Not Cross
            </h2>
            <p className="text-sm sm:text-base font-semibold text-slate-600 italic">
              Why: turnover shows the size of a business. Ethics show the worth of the person behind it.
            </p>
          </div>

          {/* Desktop Table view (hidden on mobile) */}
          <div className="hidden lg:block overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm mb-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100/80 border-b border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  <th className="py-4 px-6 w-1/4">With</th>
                  <th className="py-4 px-6 w-3/8 text-rose-700 bg-rose-50/40">I will never...</th>
                  <th className="py-4 px-6 w-3/8 text-emerald-700 bg-emerald-50/40">I will always...</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-sm">
                {[
                  {
                    with: 'Customers',
                    never: 'cheat, mislead or hide what they need to know.',
                    always: 'deliver what I promise, and make it right when I fall short.',
                  },
                  {
                    with: 'Partners',
                    never: 'hide numbers, misuse money or break their trust.',
                    always: 'stay open, and put key terms in writing before money moves.',
                  },
                  {
                    with: 'My team',
                    never: 'exploit, harass, insult or discriminate.',
                    always: 'treat them with dignity and pay what I promised, on time.',
                  },
                  {
                    with: 'Vendors and lenders',
                    never: 'delay a payment in silence or deny a commitment.',
                    always: 'pay as agreed. If I am delayed, I inform early and commit to a date.',
                  },
                  {
                    with: 'Fellow Peers',
                    never: 'misuse their trust, information or contacts, or harass anyone.',
                    always: 'protect what is shared in confidence.',
                  },
                  {
                    with: 'Society and law',
                    never: 'grow through fraud or illegal shortcuts.',
                    always: 'build a business my family can be proud of.',
                  },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">{row.with}</td>
                    <td className="py-4 px-6 text-slate-700 bg-rose-50/20">{row.never}</td>
                    <td className="py-4 px-6 text-slate-700 bg-emerald-50/20">{row.always}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards view (hidden on desktop): Three labels: With, I will never, I will always */}
          <div className="lg:hidden space-y-4 mb-10">
            {[
              {
                with: 'Customers',
                never: 'cheat, mislead or hide what they need to know.',
                always: 'deliver what I promise, and make it right when I fall short.',
              },
              {
                with: 'Partners',
                never: 'hide numbers, misuse money or break their trust.',
                always: 'stay open, and put key terms in writing before money moves.',
              },
              {
                with: 'My team',
                never: 'exploit, harass, insult or discriminate.',
                always: 'treat them with dignity and pay what I promised, on time.',
              },
              {
                with: 'Vendors and lenders',
                never: 'delay a payment in silence or deny a commitment.',
                always: 'pay as agreed. If I am delayed, I inform early and commit to a date.',
              },
              {
                with: 'Fellow Peers',
                never: 'misuse their trust, information or contacts, or harass anyone.',
                always: 'protect what is shared in confidence.',
              },
              {
                with: 'Society and law',
                never: 'grow through fraud or illegal shortcuts.',
                always: 'build a business my family can be proud of.',
              },
            ].map((card, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3"
              >
                <div>
                  <span className="text-2xs font-extrabold uppercase tracking-widest text-slate-400">
                    With
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">{card.with}</h3>
                </div>

                <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-100">
                  <span className="text-2xs font-extrabold uppercase tracking-widest text-rose-700 block mb-1">
                    I will never...
                  </span>
                  <p className="text-xs sm:text-sm text-slate-800 font-medium">
                    {card.never}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
                  <span className="text-2xs font-extrabold uppercase tracking-widest text-emerald-700 block mb-1">
                    I will always...
                  </span>
                  <p className="text-xs sm:text-sm text-slate-800 font-medium">
                    {card.always}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Highlight text (Styled with brand gradient background and left border, matching the Jim Rohn quote) */}
          <div className="my-8 py-6 px-6 sm:px-10 rounded-2xl bg-gradient-to-r from-blue-50/70 via-slate-50 to-rose-50/40 border-l-4 border-[#1D4ED8] text-center max-w-3xl mx-auto shadow-2xs border border-slate-200/80 border-l-[#1D4ED8]">
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed italic">
              &ldquo;If I make a mistake, I admit it, tell the truth and make it right. A Peer may not be perfect, but a Peer never runs away from responsibility.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOCK 8: THE PEER PROMISE (FRAMED BOX)
          ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text mb-4">
              THE PEER PROMISE
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              The Peer Promise
            </h2>
          </div>

          {/* Framed box: Prestigious, framed certificate style */}
          <div className="relative rounded-3xl bg-gradient-to-b from-slate-50 via-white to-slate-50 p-6 sm:p-10 lg:p-12 border-2 border-[#1D4ED8]/30 shadow-[0_16px_48px_rgba(29,78,216,0.1)] ring-8 ring-blue-50/80 mb-10">
            {/* Elegant Corner Accents */}
            <div className="absolute top-3 left-3 size-4 border-t-2 border-l-2 border-[#1D4ED8]" />
            <div className="absolute top-3 right-3 size-4 border-t-2 border-r-2 border-[#1D4ED8]" />
            <div className="absolute bottom-3 left-3 size-4 border-b-2 border-l-2 border-[#1D4ED8]" />
            <div className="absolute bottom-3 right-3 size-4 border-b-2 border-r-2 border-[#1D4ED8]" />

            <div className="max-w-2xl mx-auto space-y-5 text-center">
              <p className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                I am a Peer.
              </p>

              <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
                I will lead myself before I lead others.
              </p>

              <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
                I will keep learning, and grow myself as I grow my business.
              </p>

              <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
                I will do nothing unethical with my customers, my partners, my team or anyone who trusts me.
              </p>

              <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
                I will keep my word, give before I ask, and help others grow.
              </p>

              <p className="text-base sm:text-lg font-semibold text-slate-800 leading-relaxed">
                When I make a mistake, I will own it and make it right.
              </p>

              <div className="pt-6 pb-2 border-t border-slate-200">
                <p className="font-serif italic text-lg sm:text-xl font-bold brand-gradient-text">
                  Peers are Partners in Business and Friends in Life.
                </p>
              </div>

              <p className="text-sm sm:text-base font-extrabold text-slate-900 tracking-wide pt-2">
                I am a Peer. This is how I choose to live and do business.
              </p>
            </div>
          </div>

          {/* Action Buttons: Download PDF & WhatsApp Share */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GalaxyButton
              href="/Who_Is_a_Peer_Peers_Global_v1.1.pdf"
              download="Who_Is_a_Peer_Peers_Global_v1.1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="download-peer-promise-pdf"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto uppercase tracking-wide font-bold"
            >
              DOWNLOAD THE PEER PROMISE
            </GalaxyButton>

            <GalaxyButton
              href={`https://api.whatsapp.com/send?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="share-whatsapp-peer-promise"
              variant="transparent-light"
              size="lg"
              className="w-full sm:w-auto uppercase tracking-wide font-bold"
            >
              SHARE ON WHATSAPP
            </GalaxyButton>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BLOCK 9: PEER AT HEART (CLOSING)
          ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest brand-gradient-text mb-4">
              JOIN THE ECOSYSTEM
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Are you already a Peer at heart?
            </h2>
          </div>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto font-normal">
            Some entrepreneurs already live these qualities. Others decide to build them. Both are welcome, because a Peer is known by direction, not perfection. If these values are yours, you are a Peer at heart, even before you join. At Peers Global, you find your tribe: people who help you stay on this path.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <GalaxyButton
              href="https://peersunity.com/share?type=verify_and_enter"
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="peer-at-heart-become-peer"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto uppercase tracking-wide font-bold"
            >
              BECOME A PEER
            </GalaxyButton>

            <GalaxyButton
              href="https://peersunity.com/share?type=explore_circles"
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="peer-at-heart-find-circle"
              variant="transparent-light"
              size="lg"
              className="w-full sm:w-auto uppercase tracking-wide font-bold"
            >
              FIND YOUR CIRCLE
            </GalaxyButton>
          </div>

          {/* Text link to The Peers Code */}
          <div className="pt-4">
            <Link
              href="/peers-code"
              data-analytics="peer-at-heart-peers-code-link"
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#1D4ED8] hover:text-[#E11D48] transition-colors underline underline-offset-4"
            >
              <span>Read The Peers Code: the six oaths we live by inside Peers Global</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          {/* Small print */}
          <div className="pt-8 border-t border-slate-200 max-w-xl mx-auto">
            <p className="text-xs text-slate-500 leading-relaxed">
              A guide to personal character. It adds to The Peers Code and does not change the Membership Terms or the Peers Global Rulebook.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
