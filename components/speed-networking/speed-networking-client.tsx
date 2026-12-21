'use client'

import React from 'react'
import Link from 'next/link'
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Handshake,
  LogOut,
  MessageSquare,
  Play,
  QrCode,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { handleSmartAppDownload } from '@/lib/utils/app-link'

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Register',
    description: 'Book your seat through the Unity App or website.',
    icon: Calendar,
  },
  {
    step: '02',
    title: 'Prepare',
    description: 'Keep a 30-second introduction and one clear business ask ready.',
    icon: MessageSquare,
  },
  {
    step: '03',
    title: 'Meet',
    description: 'Talk one-to-one for 3 minutes per round, then move when the host signals.',
    icon: Clock,
  },
  {
    step: '04',
    title: 'Connect',
    description: 'Save contacts using the Unity App QR business card.',
    icon: QrCode,
  },
  {
    step: '05',
    title: 'Follow up',
    description: 'Fix a P2P meeting with the people you can help or learn from.',
    icon: Handshake,
  },
]

const WHY_JOIN_ITEMS = [
  {
    title: 'New relationships',
    description: 'Meet entrepreneurs outside your usual network.',
    icon: Users,
  },
  {
    title: 'Clear asks',
    description: 'Say what you need and hear what others need.',
    icon: Sparkles,
  },
  {
    title: 'Collaboration',
    description: 'Explore referrals, joint ventures, mentorship, vendor connections, and more.',
    icon: Handshake,
  },
  {
    title: 'Confidence',
    description: 'Practice introducing your business in a friendly room.',
    icon: Zap,
  },
]

const ROOM_ETIQUETTE = [
  'Listen as much as you speak.',
  'Offer help before you ask for it.',
  'No hard selling.',
  'Keep to the timer, so everyone gets an equal turn.',
]

const FAQS = [
  {
    q: 'Do I need to be a Peers Global member?',
    a: 'Sessions are designed for Peers Global members and invited business owners. Check the upcoming session details inside the Unity App or reach out via Apply to request a visitor seat.',
  },
  {
    q: 'What should I bring?',
    a: 'Your introduction, your Business Ask and the Unity App on your phone.',
  },
  {
    q: 'How long is a session?',
    a: 'Each structured one-to-one round runs for 3 minutes, giving you multiple focused conversations in a single guided session.',
  },
  {
    q: 'Is there a fee?',
    a: 'Session availability and any applicable venue or visitor fee are displayed directly when reserving your seat in the Unity App.',
  },
]

export function SpeedNetworkingClient() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0)
  const [activeVideo, setActiveVideo] = React.useState<'explainer' | 'experience'>('explainer')
  const explainerIframeRef = React.useRef<HTMLIFrameElement>(null)
  const experienceVideoRef = React.useRef<HTMLVideoElement>(null)

  const pauseYouTubeExplainer = React.useCallback(() => {
    try {
      explainerIframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }),
        '*'
      )
    } catch {
      // ignore cross-origin postMessage errors
    }
  }, [])

  React.useEffect(() => {
    if (activeVideo === 'explainer') {
      experienceVideoRef.current?.pause()
    } else {
      pauseYouTubeExplainer()
    }
  }, [activeVideo, pauseYouTubeExplainer])

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200/80 bg-[#F8FAFC]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/unity" className="hover:text-[#0F172A] transition-colors">
            Unity
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-[#0F172A]">Speed Networking</span>
        </div>
      </div>

      {/* 1. Hero Section */}
      <section className="bg-gradient-to-br from-[#F7F8FD] via-[#F5F7FE] to-[#F9F6FB] py-14 sm:py-20 border-b border-slate-100 overflow-hidden">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="pg-section-eyebrow brand-gradient-text">
              Speed Networking by Peers Global
            </p>

            <h1 className="text-4xl sm:text-[52px] lg:text-[58px] lg:leading-[64px] font-medium tracking-[-1.5px] text-[#0F172A]">
              Meet the Right People,{' '}
              <span className="block brand-gradient-text">Faster.</span>
            </h1>

            <p className="text-[17px] sm:text-[18px] leading-[29px] font-medium text-[#475569] max-w-lg">
              Short, structured one-to-one conversations where entrepreneurs meet, listen and find
              ways to collaborate.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <GalaxyButton
                type="button"
                variant="primary"
                size="lg"
                onClick={(e) => handleSmartAppDownload(e, 'peersunity://speed-collaboration')}
              >
                Join the Next Session
              </GalaxyButton>
              <GalaxyButton href="#how-it-works" variant="secondary" size="lg">
                See How It Works
              </GalaxyButton>
            </div>
          </div>

          {/* Right Column: Live Matching Waiting Room Graphic */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px] min-h-[430px] sm:min-h-[460px] flex flex-col items-center justify-center py-6">
              {/* Top-left floating pill */}
              <div className="self-start sm:ml-2 mb-3 inline-flex items-center gap-2.5 rounded-full bg-white border border-slate-100 px-4 py-2 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.12)]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] shadow-[0_0_8px_rgba(225,29,72,0.55)] animate-pulse" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.06em] brand-gradient-text">
                  PEERS GLOBAL • SPEED NETWORKING
                </span>
              </div>

              {/* Upper-right status pill */}
              <div className="self-end sm:mr-2 -mb-5 z-20 inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] border border-emerald-200/70 px-4 py-1.5 shadow-[0_12px_28px_-8px_rgba(16,185,129,0.2)]">
                <Radio className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
                <span className="text-xs sm:text-[13px] font-semibold text-[#059669]">
                  Your status: Searching for a match
                </span>
              </div>

              {/* Center concentric matching ring */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-white/95 shadow-[0_24px_60px_-12px_rgba(29,78,216,0.15),0_12px_32px_-8px_rgba(225,29,72,0.10)] flex items-center justify-center">
                {/* Outer faint rings */}
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full border border-rose-200/45"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-8 rounded-full border border-slate-200/70"
                />

                {/* Rotating gradient arc ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-11 sm:inset-12 rounded-full animate-[spin_5s_linear_infinite]"
                  style={{
                    background:
                      'conic-gradient(from 0deg, rgba(29,78,216,0.12) 0deg, #1D4ED8 90deg, #6B33C9 170deg, #E11D48 250deg, rgba(225,29,72,0.10) 360deg)',
                    padding: '6px',
                    WebkitMask:
                      'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                  }}
                />

                {/* Inner white emblem disc */}
                <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)] border border-slate-100 flex items-center justify-center p-5">
                  <img
                    src="/brand/logos/peers-global-emblem-transparent.png"
                    alt="Peers Global Emblem"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Lower-right overlapping pill */}
              <div className="self-end sm:mr-2 -mt-8 mb-4 z-20 inline-flex items-center gap-2.5 rounded-full bg-white border border-slate-100 px-4 py-2 shadow-[0_14px_34px_-8px_rgba(15,23,42,0.14)]">
                <span className="w-6 h-6 rounded-full bg-rose-50 flex items-center justify-center text-[#E11D48]">
                  <LogOut className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#0F172A]">
                  Leave Waiting Room
                </span>
              </div>

              {/* Bottom Instant Matching card */}
              <div className="self-start sm:ml-6 w-full max-w-[360px] rounded-2xl bg-white/95 border border-slate-100 px-5 py-4 shadow-[0_20px_48px_-12px_rgba(29,78,216,0.14)] flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] flex items-center justify-center text-white shrink-0 shadow-md">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xs sm:text-sm font-bold text-[#1D4ED8]">
                    Instant Matching
                  </p>
                  <p className="text-xs sm:text-[13px] leading-snug text-[#334155] font-medium">
                    You&apos;re automatically paired 1-on-1 with the next available peer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What is Peers Global Speed Networking? */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="pg-section-eyebrow brand-gradient-text">
            One Room. Many New Partners.
          </p>
          <h2 className="text-3xl sm:text-[40px] sm:leading-[48px] font-medium tracking-tight text-[#0F172A]">
            What is Peers Global Speed Networking?
          </h2>
          <p className="text-[17px] sm:text-[18px] leading-[1.75] text-[#475569]">
            Speed networking is a guided session where you meet several entrepreneurs one after
            another. It is a starting point, not a sales floor. You introduce yourself, share what
            you are looking for, and offer how you can help. The relationship grows afterwards
            through one-to-one (P2P) meetings and your Circle.
          </p>
        </div>
      </section>

      {/* 3. Experience & Explainer Videos (Interactive Split Showcase) */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-24 border-b border-slate-200/70">
        {/* Sweeping Peers Global Brand Gradient Arc on Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-1/2 -right-32 -translate-y-1/2 w-[56%] h-[118%] rounded-l-full bg-gradient-to-br from-[#1D4ED8] via-[#6B33C9] to-[#E11D48] opacity-95"
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading + Interactive Selector Cards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="pg-section-eyebrow brand-gradient-text">
                Inside the Room
              </p>
              <h2 className="text-3xl sm:text-[42px] sm:leading-[48px] font-medium tracking-[-1px] text-[#0F172A]">
                Every conversation can start a{' '}
                <span className="brand-gradient-text">collaboration</span>
              </h2>
            </div>

            <div className="space-y-3.5 max-w-md">
              {[
                {
                  id: 'explainer' as const,
                  title: 'How it works',
                  subtitle: 'A short explainer of speed networking.',
                },
                {
                  id: 'experience' as const,
                  title: 'Member experience',
                  subtitle: 'A live session in the Unity App.',
                },
              ].map((tab) => {
                const isActive = activeVideo === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveVideo(tab.id)}
                    style={
                      isActive
                        ? {
                            border: '2px solid transparent',
                            backgroundImage:
                              'linear-gradient(#ffffff, #ffffff), linear-gradient(135deg, #1D4ED8 0%, #6B33C9 50%, #E11D48 100%)',
                            backgroundOrigin: 'border-box',
                            backgroundClip: 'padding-box, border-box',
                          }
                        : undefined
                    }
                    className={`w-full text-left rounded-2xl px-6 py-4 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'shadow-[0_10px_28px_-8px_rgba(29,78,216,0.18),0_6px_16px_-6px_rgba(225,29,72,0.14)]'
                        : 'bg-transparent border-2 border-transparent hover:bg-slate-50 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <p
                      className={`text-base font-semibold ${
                        isActive ? 'brand-gradient-text' : 'text-slate-600'
                      }`}
                    >
                      {tab.title}
                    </p>
                    <p className="mt-0.5 text-sm text-[#475569]">
                      {tab.subtitle}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Column: Overlapping 9:16 Phone Frames over Gradient Arc */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end py-4">
            {/* Mobile gradient backdrop */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-0 rounded-3xl bg-gradient-to-br from-[#1D4ED8] via-[#6B33C9] to-[#E11D48]"
            />

            <div className="relative z-10 flex items-center justify-center px-4 py-6 lg:p-0 lg:pr-4">
              {/* Explainer Phone */}
              <div
                onClick={() => setActiveVideo('explainer')}
                className={`relative aspect-[9/16] rounded-[28px] overflow-hidden bg-slate-950 border-[5px] border-[#0F172A] shadow-2xl transition-all duration-500 ${
                  activeVideo === 'explainer'
                    ? 'z-20 w-[250px] sm:w-[290px] scale-100 opacity-100'
                    : 'z-10 w-[210px] sm:w-[240px] scale-95 opacity-85 -mr-14 sm:-mr-16 cursor-pointer hover:opacity-100'
                }`}
              >
                <iframe
                  ref={explainerIframeRef}
                  src="https://www.youtube.com/embed/P_hUhZTsGvI?enablejsapi=1"
                  title="Peers Global Speed Networking Explainer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full border-0 ${
                    activeVideo === 'explainer' ? '' : 'pointer-events-none'
                  }`}
                />
              </div>

              {/* Member Experience Phone */}
              <div
                onClick={() => setActiveVideo('experience')}
                className={`relative aspect-[9/16] rounded-[28px] overflow-hidden bg-slate-950 border-[5px] border-[#0F172A] shadow-2xl transition-all duration-500 ${
                  activeVideo === 'experience'
                    ? 'z-20 w-[250px] sm:w-[290px] scale-100 opacity-100 -ml-14 sm:-ml-16'
                    : 'z-10 w-[210px] sm:w-[240px] scale-95 opacity-85 -ml-14 sm:-ml-16 cursor-pointer hover:opacity-100'
                }`}
              >
                <video
                  ref={experienceVideoRef}
                  src="/videos/speed-networking-experience.mp4"
                  controls={activeVideo === 'experience'}
                  playsInline
                  preload="metadata"
                  onPlay={() => {
                    if (activeVideo !== 'experience') setActiveVideo('experience')
                    pauseYouTubeExplainer()
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How It Works */}
      <section id="how-it-works" className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="pg-section-eyebrow brand-gradient-text">
              Simple 5-Step Flow
            </p>
            <h2 className="text-3xl sm:text-[40px] sm:leading-[48px] font-medium tracking-tight text-[#0F172A]">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="animated-glow-card group !rounded-2xl shadow-xs hover:shadow-xl transition-all h-full"
                >
                  <svg className="animated-border-svg !rounded-2xl" aria-hidden="true">
                    <defs>
                      <linearGradient id={`snHowGrad-${idx}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#1D4ED8" />
                        <stop offset="100%" stopColor="#E11D48" />
                      </linearGradient>
                    </defs>
                    <rect
                      x="0"
                      y="0"
                      width="100%"
                      height="100%"
                      rx="15"
                      ry="15"
                      className={`animated-border-path ${idx % 2 === 1 ? 'animated-border-path-2' : ''}`}
                      style={{ stroke: `url(#snHowGrad-${idx})` }}
                    />
                  </svg>
                  <div className="relative z-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-3 h-full">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#1D4ED8]">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-xs font-bold tracking-wider brand-gradient-text">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-medium text-[#0F172A]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Join */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="pg-section-eyebrow brand-gradient-text">
              Value for Every Founder
            </p>
            <h2 className="text-3xl sm:text-[40px] sm:leading-[48px] font-medium tracking-tight text-[#0F172A]">
              Why Join
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_JOIN_ITEMS.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="animated-glow-card group !rounded-2xl shadow-xs hover:shadow-xl transition-all h-full"
                >
                  <svg className="animated-border-svg !rounded-2xl" aria-hidden="true">
                    <defs>
                      <linearGradient id={`snWhyGrad-${idx}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#1D4ED8" />
                        <stop offset="100%" stopColor="#E11D48" />
                      </linearGradient>
                    </defs>
                    <rect
                      x="0"
                      y="0"
                      width="100%"
                      height="100%"
                      rx="15"
                      ry="15"
                      className={`animated-border-path ${idx % 2 === 1 ? 'animated-border-path-2' : ''}`}
                      style={{ stroke: `url(#snWhyGrad-${idx})` }}
                    />
                  </svg>
                  <div className="relative z-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-3 h-full">
                    <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#1D4ED8]">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h3 className="text-lg font-medium text-[#0F172A]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. Who Should Attend & Room Etiquette */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="animated-glow-card group !rounded-2xl shadow-xs hover:shadow-xl transition-all h-full">
            <svg className="animated-border-svg !rounded-2xl" aria-hidden="true">
              <defs>
                <linearGradient id="snAttendGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1D4ED8" />
                  <stop offset="100%" stopColor="#E11D48" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="100%" height="100%" rx="15" ry="15" className="animated-border-path" style={{ stroke: 'url(#snAttendGrad)' }} />
            </svg>
            <div className="relative z-10 rounded-2xl border border-[#E2E8F0] bg-white p-7 sm:p-9 space-y-4 h-full">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#1D4ED8]">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#0F172A]">Who Should Attend</h2>
              <p className="text-base leading-relaxed text-[#475569]">
                Founders, business owners, and professionals who want to give first and grow together.
              </p>
              <div className="pt-2">
                <Link
                  href="/who-belongs-here"
                  className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] hover:text-[#E11D48] transition-colors"
                >
                  See Who Belongs at Peers Global →
                </Link>
              </div>
            </div>
          </div>

          <div className="animated-glow-card group !rounded-2xl shadow-xs hover:shadow-xl transition-all h-full">
            <svg className="animated-border-svg !rounded-2xl" aria-hidden="true">
              <defs>
                <linearGradient id="snEtiquetteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1D4ED8" />
                  <stop offset="100%" stopColor="#E11D48" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="100%" height="100%" rx="15" ry="15" className="animated-border-path animated-border-path-2" style={{ stroke: 'url(#snEtiquetteGrad)' }} />
            </svg>
            <div className="relative z-10 rounded-2xl border border-[#E2E8F0] bg-white p-7 sm:p-9 space-y-4 h-full">
              <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-[#E11D48]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium text-[#0F172A]">Room Etiquette</h2>
              <ul className="space-y-3 pt-1">
                {ROOM_ETIQUETTE.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5 text-sm sm:text-base text-[#334155]">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#1D4ED8] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Upcoming Sessions */}
      <section id="upcoming-sessions" className="py-14 sm:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="pg-section-eyebrow brand-gradient-text">
              Reserve Your Seat
            </p>
            <h2 className="text-3xl sm:text-[40px] sm:leading-[48px] font-medium tracking-tight text-[#0F172A]">
              Upcoming Sessions
            </h2>
            <p className="text-base text-[#475569]">
              Speed networking sessions run across active Peers Global cities and inside the Unity
              App. Check live dates, venues, and available seats directly in Unity.
            </p>
          </div>

          <div className="max-w-[820px] mx-auto rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <span className="inline-block rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                Live Schedule in Unity App
              </span>
              <h3 className="text-xl sm:text-2xl font-medium text-[#0F172A]">
                Book Your Speed Networking Seat
              </h3>
              <p className="text-sm text-[#475569] max-w-lg">
                View upcoming session dates, city venues, fee details, and remaining seats directly
                on the Peers Unity App—or apply to join your local Circle.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <GalaxyButton
                type="button"
                variant="primary"
                size="md"
                onClick={(e) => handleSmartAppDownload(e, 'peersunity://speed-collaboration')}
              >
                Open Unity App
              </GalaxyButton>
              <GalaxyButton href="/apply" variant="secondary" size="md">
                Register
              </GalaxyButton>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-3">
            <p className="pg-section-eyebrow brand-gradient-text">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-[40px] sm:leading-[48px] font-medium tracking-tight text-[#0F172A]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-base font-medium text-[#0F172A]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#475569]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 9. Closing Banner */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#0F172A]">
            Peers are Partners in Business and{' '}
            <span className="brand-gradient-text">Friends in Life.</span>
          </h2>
          <div className="pt-1">
            <GalaxyButton href="/apply" variant="primary" size="lg">
              Reserve Your Seat
            </GalaxyButton>
          </div>
        </div>
      </section>
    </div>
  )
}
