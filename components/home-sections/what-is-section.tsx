'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'

const VIDEO_ID = 'M4J1PwVSC9Q'

export function WhatIsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<any>(null)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    let destroyed = false

    const initPlayer = () => {
      if (destroyed || !containerRef.current || !(window as any).YT?.Player) return
      playerRef.current = new (window as any).YT.Player(containerRef.current, {
        width: '100%',
        height: '100%',
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: VIDEO_ID,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          rel: 0,
          playsinline: 1,
          modestbranding: 1,
          origin: typeof window !== 'undefined' ? window.location.origin : undefined,
        },
        events: {
          onReady: (e: any) => {
            try {
              e.target.mute()
              e.target.playVideo()
            } catch {}
          },
          onStateChange: (e: any) => {
            const YTState = (window as any).YT?.PlayerState
            if (YTState && e.data === YTState.ENDED) {
              try {
                e.target.seekTo(0, true)
                e.target.playVideo()
              } catch {}
            }
          },
        },
      })
    }

    if ((window as any).YT?.Player) {
      initPlayer()
    } else {
      const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]')
      if (!existingScript) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        document.head.appendChild(tag)
      }
      const prevReady = (window as any).onYouTubeIframeAPIReady
      ;(window as any).onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady()
        initPlayer()
      }
    }

    return () => {
      destroyed = true
      try {
        playerRef.current?.destroy?.()
      } catch {}
    }
  }, [])

  const toggleMute = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    const p = playerRef.current
    if (!p) return
    try {
      if (nextMuted) {
        p.mute()
      } else {
        p.unMute()
        p.setVolume(100)
        p.playVideo()
      }
    } catch {}
  }
  return (
    <section className="fd-what-is-mindvalley" id="fd-what-is-mindvalley">
      <div className="fd-what-is-mindvalley__inner">
        <div className="fd-what-is-mindvalley__intro">
          {/* Eyebrow & Titles */}
          <div className="fd-what-is-mindvalley__titles">
            <p className="fd-what-is-mindvalley__eyebrow brand-gradient-text" data-fd-rise="0">
              WHAT IS PEERS GLOBAL?
            </p>

            <div className="fd-what-is-mindvalley__copy">
              <h2 className="fd-what-is-mindvalley__headline" data-fd-rise="80">
                <span>More than a network.</span>{' '}
                <span>A way of growing together.</span>
              </h2>
              <div className="space-y-3 max-w-3xl mx-auto">
                <p className="fd-what-is-mindvalley__paragraph" data-fd-rise="160">
                  PEERS GLOBAL is built around a simple belief: Entrepreneurs grow differently when they stop building in isolation. It brings entrepreneurs into structured relationships where business experience, knowledge, introductions, problem-solving, support and contribution can move between people.
                </p>
                <p className="text-sm sm:text-base text-slate-600 font-medium" data-fd-rise="200">
                  The structure is designed around three dimensions of entrepreneurial growth:
                </p>
              </div>
            </div>
          </div>

          {/* 3 Core Pillars (LSR) matching layout */}
          <div className="fd-what-is-mindvalley__stats !gap-8 md:!gap-12 lg:!gap-16">
            {/* Pillar 1 - Learning */}
            <div className="fd-what-is-mindvalley__stat max-w-[340px] text-center" data-fd-rise="240">
              <h3 className="fd-what-is-mindvalley__stat-value !text-2xl sm:!text-[28px] !leading-tight font-bold">
                L — Learning
              </h3>
              <p className="fd-what-is-mindvalley__stat-label !text-sm text-slate-600 mt-2 font-normal leading-relaxed">
                Growth through knowledge, mentorship, and shared experiences.
              </p>
            </div>

            {/* Pillar 2 - Sales */}
            <div className="fd-what-is-mindvalley__stat max-w-[340px] text-center" data-fd-rise="300">
              <h3 className="fd-what-is-mindvalley__stat-value !text-2xl sm:!text-[28px] !leading-tight font-bold">
                S — Sales
              </h3>
              <p className="fd-what-is-mindvalley__stat-label !text-sm text-slate-600 mt-2 font-normal leading-relaxed">
                Real business through referrals, networking, and collaborations.
              </p>
            </div>

            {/* Pillar 3 - Resources */}
            <div className="fd-what-is-mindvalley__stat max-w-[340px] text-center" data-fd-rise="360">
              <h3 className="fd-what-is-mindvalley__stat-value !text-2xl sm:!text-[28px] !leading-tight font-bold">
                R — Resources
              </h3>
              <p className="fd-what-is-mindvalley__stat-label !text-sm text-slate-600 mt-2 font-normal leading-relaxed">
                Tools, media, and platforms to support and scale your business.
              </p>
            </div>
          </div>

          {/* Our Core Belief */}
          <div className="text-center mt-2 max-w-xl mx-auto" data-fd-rise="400">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-1">
              Our Core Belief
            </p>
            <p className="text-base sm:text-lg font-serif italic text-slate-800 font-medium">
              &ldquo;We believe with confidence that any business can grow - when it focuses on Learning, Sales, and Resources.&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Cinematic Showcase Video Player (Continuous Autoplay Loop, Clean Framing) */}
      <div style={{ position: 'relative', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
        <div className="relative aspect-[16/9] w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-slate-950 border border-slate-200/80">
          <div className="w-full h-full pointer-events-none scale-[1.03]">
            <div ref={containerRef} className="w-full h-full" />
          </div>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/75 hover:bg-slate-950/90 text-white text-xs font-medium backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-lg"
          >
            {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            <span>{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
