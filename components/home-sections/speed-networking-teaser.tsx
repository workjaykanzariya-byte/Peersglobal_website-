'use client'

import React from 'react'
import { Clock } from 'lucide-react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { handleSmartAppDownload } from '@/lib/utils/app-link'

interface ConversationPair {
  you: string
  peer: string
}

const CONVERSATIONS: ConversationPair[] = [
  {
    you: 'What are you looking for this month?',
    peer: 'Manufacturers who need better packaging. How can I help you?',
  },
  {
    you: 'Who is your ideal client? I may know someone.',
    peer: 'Growing clinics planning new interiors. Who would help you most?',
  },
  {
    you: 'Are you open to a joint venture?',
    peer: "Yes, if our strengths complement each other. Let's explore it.",
  },
  {
    you: 'I do branding and you run events. Shall we collaborate?',
    peer: "I like that. Let's try one small project together.",
  },
  {
    you: 'Know a reliable logistics vendor? Mine keeps delaying.',
    peer: 'I use one I trust. Happy to introduce you.',
  },
  {
    you: 'Hiring good salespeople is tough. How do you manage it?',
    peer: 'A paid trial week helped us. Happy to share how.',
  },
  {
    you: "I'm stuck on pricing. Could I get your view?",
    peer: "Of course. I faced that too. Let's think it through.",
  },
  {
    you: 'Shall we continue this in a Peer-to-Peer meeting?',
    peer: "Yes, let's. Does Thursday or Friday work for you?",
  },
  {
    you: "I'm expanding to Surat next year. Any advice?",
    peer: 'I know that market. I can connect you with someone.',
  },
  {
    you: 'I help exporters with documentation. Could that help anyone here?',
    peer: "Yes, one Peer comes to mind. I'll check with them.",
  },
]

export function SpeedNetworkingTeaser() {
  const [pairIndex, setPairIndex] = React.useState(0)
  const [youVisible, setYouVisible] = React.useState(true)
  const [peerVisible, setPeerVisible] = React.useState(true)
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      setPrefersReducedMotion(true)
    }
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
      if (e.matches) {
        setYouVisible(true)
        setPeerVisible(true)
      }
    }
    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [])

  React.useEffect(() => {
    if (prefersReducedMotion) {
      setYouVisible(true)
      setPeerVisible(true)
      return
    }

    const timers: ReturnType<typeof setTimeout>[] = []

    const scheduleCycle = () => {
      setYouVisible(true)
      setPeerVisible(true)

      timers.push(
        setTimeout(() => {
          setYouVisible(false)
        }, 4000)
      )

      timers.push(
        setTimeout(() => {
          setPeerVisible(false)
        }, 4400)
      )

      timers.push(
        setTimeout(() => {
          setPairIndex((prev) => (prev + 1) % CONVERSATIONS.length)
          setYouVisible(true)
        }, 5000)
      )

      timers.push(
        setTimeout(() => {
          setPeerVisible(true)
        }, 5800)
      )

      timers.push(
        setTimeout(() => {
          scheduleCycle()
        }, 6800)
      )
    }

    scheduleCycle()

    return () => {
      timers.forEach((t) => clearTimeout(t))
    }
  }, [prefersReducedMotion])

  const currentPair = CONVERSATIONS[pairIndex]

  return (
    <section
      id="speed-networking-teaser"
      className="w-full bg-[#F4F7FC] border-y border-slate-200/70 py-16 sm:py-20 md:py-24 overflow-x-clip"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-6">
          <p className="pg-section-eyebrow brand-gradient-text">
            Speed Networking
          </p>

          <h2 className="text-3xl sm:text-[40px] sm:leading-[48px] font-medium tracking-[-1px] text-[#0F172A]">
            Your next collaboration is one call away
          </h2>

          <p className="text-[17px] sm:text-[18px] leading-[29px] font-medium text-[#475569] max-w-lg">
            Meet several peers one after another, in one-to-one video calls inside the Unity App.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            <GalaxyButton href="/speed-networking" variant="primary" size="lg">
              Explore Speed Networking
            </GalaxyButton>
            <GalaxyButton
              type="button"
              variant="secondary"
              size="lg"
              onClick={(e) => handleSmartAppDownload(e, 'peersunity://speed-collaboration')}
            >
              Join Speed Networking
            </GalaxyButton>
          </div>
        </div>

        {/* Right Column: Animated Chat Bubbles */}
        <div className="lg:col-span-6 flex flex-col items-stretch">
          {/* Fixed-height stage prevents layout shift during bubble transitions */}
          <div className="min-h-[250px] sm:min-h-[260px] flex flex-col justify-center gap-5">
            {/* You Bubble (Left) */}
            <div className="flex justify-start min-h-[104px] items-end">
              <div
                style={{
                  transformOrigin: 'bottom left',
                  transition: prefersReducedMotion
                    ? 'none'
                    : youVisible
                      ? 'opacity 0.7s cubic-bezier(.34,1.56,.64,1), transform 0.7s cubic-bezier(.34,1.56,.64,1)'
                      : 'opacity 0.6s ease-in, transform 0.6s ease-in',
                  opacity: youVisible ? 1 : 0,
                  transform: youVisible
                    ? 'translateY(0px) scale(1)'
                    : 'translateY(-26px) scale(0.6)',
                }}
                className="w-full max-w-[450px] rounded-[30px] bg-white border border-slate-200/80 px-6 sm:px-7 py-5 shadow-[0_14px_36px_-10px_rgba(15,23,42,0.10)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#1D4ED8] mb-1.5">
                  You
                </p>
                <p className="text-[16px] sm:text-[17px] leading-[25px] font-medium text-[#0F172A]">
                  {currentPair.you}
                </p>
              </div>
            </div>

            {/* Your next peer Bubble (Right) */}
            <div className="flex justify-end min-h-[108px] items-end">
              <div
                style={{
                  transformOrigin: 'bottom right',
                  transition: prefersReducedMotion
                    ? 'none'
                    : peerVisible
                      ? 'opacity 0.7s cubic-bezier(.34,1.56,.64,1), transform 0.7s cubic-bezier(.34,1.56,.64,1)'
                      : 'opacity 0.6s ease-in, transform 0.6s ease-in',
                  opacity: peerVisible ? 1 : 0,
                  transform: peerVisible
                    ? 'translateY(0px) scale(1)'
                    : 'translateY(-26px) scale(0.6)',
                }}
                className="w-full max-w-[450px] rounded-[30px] bg-gradient-to-r from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] px-6 sm:px-7 py-5 text-white shadow-[0_18px_42px_-10px_rgba(29,78,216,0.28)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-white/80 mb-1.5">
                  Your next peer
                </p>
                <p className="text-[16px] sm:text-[17px] leading-[25px] font-medium text-white">
                  {currentPair.peer}
                </p>
              </div>
            </div>
          </div>

          {/* Chip below bubbles */}
          <div className="mt-5 flex items-center pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200/80 px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] shadow-2xs">
              <Clock className="w-3.5 h-3.5 text-[#1D4ED8]" />
              5:00 per round
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
