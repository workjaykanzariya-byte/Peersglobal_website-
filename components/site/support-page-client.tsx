'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronDown, ChevronRight, MessageCircle, HelpCircle, Users, Layers, Smartphone, CreditCard, ShieldAlert, Mail } from 'lucide-react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { SITE } from '@/lib/data/site'

declare global {
  interface Window {
    THREE?: any
  }
}

const TOPICS = [
  {
    title: 'Membership',
    desc: 'Tiers, criteria and the joining process.',
    href: '/membership/faq',
    icon: Users,
  },
  {
    title: 'Circles',
    desc: 'Find a Circle near you or in your industry.',
    href: '/circles/find',
    icon: Layers,
  },
  {
    title: 'Unity app',
    desc: 'See how the digital community works.',
    href: '/unity',
    icon: Smartphone,
  },
  {
    title: 'Payments and refunds',
    desc: 'Read the refund policy.',
    href: '/refund-policy',
    icon: CreditCard,
  },
  {
    title: 'Grievance',
    desc: 'Raise a formal complaint.',
    href: '/grievance',
    icon: ShieldAlert,
  },
  {
    title: 'Contact us',
    desc: 'Reach the Peers Global team.',
    href: '/contact',
    icon: Mail,
  },
]

const QUICK_FAQS = [
  {
    q: 'How do I become a member?',
    a: (
      <>
        Start at{' '}
        <Link href="/apply" className="text-[#1D4ED8] font-semibold hover:underline">
          Join Peers Global
        </Link>
        . The{' '}
        <Link href="/membership/criteria" className="text-[#1D4ED8] font-semibold hover:underline">
          criteria and process
        </Link>{' '}
        page explains the steps.
      </>
    ),
  },
  {
    q: 'How much does membership cost?',
    a: (
      <>
        Compare the options on{' '}
        <Link href="/membership/tiers" className="text-[#1D4ED8] font-semibold hover:underline">
          tiers and pricing
        </Link>
        .
      </>
    ),
  },
  {
    q: 'How do I find or start a Circle?',
    a: (
      <>
        Use{' '}
        <Link href="/circles/find" className="text-[#1D4ED8] font-semibold hover:underline">
          Find Your Circle
        </Link>
        , or{' '}
        <Link href="/start-a-circle" className="text-[#1D4ED8] font-semibold hover:underline">
          start a new one
        </Link>
        .
      </>
    ),
  },
  {
    q: 'Where do I get the Unity app?',
    a: (
      <>
        It is available on the{' '}
        <a
          href={SITE.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1D4ED8] font-semibold hover:underline"
        >
          App Store
        </a>{' '}
        and{' '}
        <a
          href={SITE.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1D4ED8] font-semibold hover:underline"
        >
          Google Play
        </a>
        .
      </>
    ),
  },
]

export function SupportPageClient() {
  const stageRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<SVGSVGElement>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [name, setName] = useState('')
  const [topic, setTopic] = useState('Membership')
  const [question, setQuestion] = useState('')

  useEffect(() => {
    let cleanup: (() => void) | undefined
    let cancelled = false

    const initThree = () => {
      if (cancelled) return
      const THREE = window.THREE
      const box = stageRef.current
      const mark = markRef.current
      if (!THREE || !box || !mark) return

      let renderer: any
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      } catch {
        return
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      box.innerHTML = ''
      box.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
      scene.add(new THREE.HemisphereLight(0xffffff, 0x6677aa, 0.85))
      const sun = new THREE.DirectionalLight(0xffffff, 0.55)
      sun.position.set(4, 6, 8)
      scene.add(sun)

      const mat = (c: number, o?: Record<string, unknown>) =>
        new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.28, metalness: 0.15 }, o))
      const blue = mat(0x1d4ed8)
      const red = mat(0xe11d48, { emissive: 0x44000a })
      const light = mat(0x3d74ff)
      const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z)
      const logo = new THREE.Group()
      scene.add(logo)
      const parts: any[] = []

      const add = (mesh: any, z: number, delay: number) => {
        mesh.userData = { z, delay }
        logo.add(mesh)
        parts.push(mesh)
        return mesh
      }

      const tube = (curve: any, r: number, m: any) =>
        new THREE.Mesh(new THREE.TubeGeometry(curve, 240, r, 14, false), m)

      const K = 3.1 / 830
      const P = (x: number, y: number) => V((x - 965) * K, (967 - y) * K)

      mark.querySelectorAll('path').forEach((el, i) => {
        const len = el.getTotalLength()
        const n = i < 4 ? 360 : 2
        const pts = Array.from({ length: n + 1 }, (_, j) => {
          const q = el.getPointAtLength((len * j) / n)
          return P(q.x, q.y)
        })
        const curve =
          i < 4
            ? new THREE.CatmullRomCurve3(pts.slice(0, -1), true, 'centripetal')
            : new THREE.LineCurve3(pts[0], pts[2])
        add(tube(curve, 0.055, blue), 0, i * 0.1)
      })

      const ball = (r: number, m: any) => new THREE.Mesh(new THREE.SphereGeometry(r, 32, 32), m)
      mark.querySelectorAll('circle').forEach((el, i) => {
        const b = ball(0.22, red)
        b.position.copy(P(+(el.getAttribute('cx') || 0), +(el.getAttribute('cy') || 0)))
        add(b, 0, 0.8 + i * 0.12)
      })

      const orbits = [
        [4, 1.15, 0.35, 0.35],
        [4.4, 1.35, -0.45, -0.25],
      ].map(([r, x, y, speed]) => {
        const g = new THREE.Group()
        g.rotation.set(x, y, 0)
        g.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 160), mat(0x9fb4ee)))
        const dot = ball(0.15, light)
        g.add(dot)
        scene.add(g)
        return { r, dot, speed }
      })

      let mx = 0
      let my = 0
      const onPointerMove = (e: PointerEvent) => {
        mx = e.clientX / window.innerWidth - 0.5
        my = e.clientY / window.innerHeight - 0.5
      }
      window.addEventListener('pointermove', onPointerMove)

      const resize = () => {
        if (!box) return
        const w = box.clientWidth || 320
        const h = box.clientHeight || 340
        renderer.setSize(w, h)
        cam.aspect = w / h
        cam.position.z = 15.5 / Math.min(1, cam.aspect)
        cam.updateProjectionMatrix()
      }
      window.addEventListener('resize', resize)
      resize()

      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const clock = new THREE.Clock()
      let rafId = 0

      const frame = () => {
        if (cancelled) return
        const t = still ? 4 : clock.getElapsedTime()
        parts.forEach((p) => {
          const k = Math.min(1, Math.max(0, (t - p.userData.delay) / 1.1))
          const e = 1 - Math.pow(1 - k, 3)
          p.scale.setScalar(0.01 + 0.99 * e)
          p.position.z = p.userData.z + (p.geometry.type === 'SphereGeometry' ? 0 : (1 - e) * 6)
        })
        orbits.forEach((o) => {
          const a = t * o.speed * 2
          o.dot.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0)
        })
        logo.rotation.y += (Math.sin(t * 0.45) * 0.22 + mx * 0.5 - logo.rotation.y) * 0.05
        logo.rotation.x += (my * 0.35 - logo.rotation.x) * 0.05
        logo.position.y = Math.sin(t * 0.9) * 0.12
        renderer.render(scene, cam)
        if (!still) {
          rafId = window.requestAnimationFrame(frame)
        }
      }
      frame()

      cleanup = () => {
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('resize', resize)
        if (rafId) window.cancelAnimationFrame(rafId)
        try {
          renderer.dispose()
          if (renderer.domElement && renderer.domElement.parentNode === box) {
            box.removeChild(renderer.domElement)
          }
        } catch {}
      }
    }

    if (window.THREE) {
      initThree()
    } else {
      const existing = document.querySelector('script[data-pg-three="1"]') as HTMLScriptElement | null
      if (existing) {
        existing.addEventListener('load', initThree, { once: true })
      } else {
        const script = document.createElement('script')
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
        script.async = true
        script.dataset.pgThree = '1'
        script.onload = initThree
        document.head.appendChild(script)
      }
    }

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  const handleCardMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`
  }

  const handleCardLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = ''
  }

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Support request (${topic})\nName: ${name.trim()}\n${question.trim()}`
    const url = `https://wa.me/919316120831?text=${encodeURIComponent(msg)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-slate-900 font-sans selection:bg-rose-100 selection:text-[#E11D48]">
      {/* Brand Icon Gradient (#brandIconGrad required by globals.css) + Three.js SVG template */}
      <svg width="0" height="0" aria-hidden="true" className="w-0 h-0 absolute pointer-events-none">
        <defs>
          <linearGradient id="brandIconGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
        </defs>
      </svg>
      <svg
        ref={markRef}
        width="0"
        height="0"
        aria-hidden="true"
        className="absolute pointer-events-none opacity-0"
        viewBox="221 116 1488 1702"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="30"
      >
        <path d="M854 169C922 128 1008 128 1075 169L1581 473C1647 512 1684 580 1687 650V1285C1684 1357 1645 1424 1581 1463L1075 1766C1008 1807 922 1807 854 1766L348 1463C283 1424 246 1357 243 1287V648C246 579 284 512 348 473Z" />
        <path d="M507 544H1423C1479 547 1522 579 1546 624C1573 678 1572 743 1543 795L1089 1543C1060 1591 1013 1617 965 1617C916 1617 870 1591 841 1543L388 795C357 743 355 678 383 624C408 578 453 547 507 544Z" />
        <path d="M841 383C870 335 915 310 964 310C1014 310 1060 335 1089 383L1537 1138C1569 1192 1570 1258 1542 1313C1516 1362 1472 1389 1418 1391H512C458 1390 412 1362 386 1313C358 1258 361 1192 393 1138Z" />
        <path d="M746 967a217 217 0 1 0 434 0a217 217 0 1 0 -434 0" />
        <path d="M965 138V544" />
        <path d="M963 1391V1796" />
        <path d="M243 969H491" />
        <path d="M1436 962H1687" />
        <circle cx="963" cy="327" r="58" fill="#E11D48" stroke="none" />
        <circle cx="963" cy="1604" r="58" fill="#E11D48" stroke="none" />
        <circle cx="491" cy="967" r="58" fill="#E11D48" stroke="none" />
        <circle cx="1436" cy="967" r="58" fill="#E11D48" stroke="none" />
      </svg>

      {/* Breadcrumbs */}
      <div className="border-b border-slate-200/80 bg-white/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-[#1D4ED8] transition-colors">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-slate-400" />
          <span className="font-bold brand-gradient-text">Support</span>
        </div>
      </div>

      {/* 1. Hero Section with 3D Emblem */}
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_72%_45%,#EFF6FF_0%,#FAFBFD_45%,#FFFFFF_75%)] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="contents lg:flex lg:flex-col lg:items-start lg:col-span-5 lg:text-left">
              <div className="order-1 lg:order-none text-center lg:text-left flex flex-col items-center lg:items-start">
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-slate-950">
                  How can we{' '}
                  <span className="block brand-gradient-text">help you today?</span>
                </h1>
                <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#E11D48] mt-6 lg:mb-5" />
              </div>

              <div className="order-3 lg:order-none text-center lg:text-left flex flex-col items-center lg:items-start">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[44ch] mb-8">
                  Questions about Circles, membership or the Unity app? You never have to figure it out alone.
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <GalaxyButton href="#ask" variant="gradient-white" size="lg">
                    Send a question
                  </GalaxyButton>
                  <GalaxyButton href="#faq" variant="white-gradient" size="lg">
                    Quick answers
                  </GalaxyButton>
                </div>
              </div>
            </div>

            <div className="order-2 lg:order-none lg:col-span-7">
              <div
                ref={stageRef}
                aria-hidden="true"
                className="relative w-full h-[320px] sm:h-[420px] lg:h-[min(60vh,540px)] touch-pan-y"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Choose a Topic (3D Tilt Cards) */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <span className="pg-section-eyebrow brand-gradient-text">Support Directory</span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">
              Choose a topic
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {TOPICS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  onPointerMove={handleCardMove}
                  onPointerLeave={handleCardLeave}
                  className="group relative p-[1px] rounded-2xl bg-slate-200/80 hover:bg-gradient-to-r hover:from-[#1D4ED8] hover:to-[#E11D48] transition-all duration-200 shadow-2xs hover:shadow-xl"
                >
                  <div className="rounded-[15px] bg-white p-6 sm:p-7 h-full flex flex-col justify-between gap-4">
                    <div className="size-11 rounded-xl bg-gradient-to-br from-[#1D4ED8] to-[#E11D48] shadow-sm flex items-center justify-center shrink-0">
                      <Icon
                        className="size-5 text-white stroke-white"
                        strokeWidth={2.2}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-slate-950 group-hover:brand-gradient-text transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Quick Answers */}
      <section id="faq" className="py-14 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <span className="pg-section-eyebrow brand-gradient-text">FAQ</span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">
              Quick answers
            </h2>
          </div>

          <div className="space-y-3">
            {QUICK_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-2xs overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="flex items-center gap-3 font-bold text-sm sm:text-base text-slate-950">
                      <span className="size-7 rounded-lg bg-gradient-to-br from-[#1D4ED8] to-[#E11D48] flex items-center justify-center shrink-0">
                        <HelpCircle className="size-4 text-white stroke-white" strokeWidth={2.2} />
                      </span>
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`size-4.5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E11D48]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. Still Need Help? (WhatsApp Support Form) */}
      <section id="ask" className="py-14 sm:py-20 bg-white scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <span className="pg-section-eyebrow brand-gradient-text">Direct Support</span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">
              Still need help?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Send your question directly to our Secretariat team on WhatsApp for quick personal assistance.
            </p>
          </div>

          <form
            onSubmit={handleWhatsAppSubmit}
            className="rounded-3xl bg-[#FAFBFD] border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1D4ED8] to-[#E11D48]" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-slate-900">Your name *</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g. Hardik Parmar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1D4ED8] text-sm text-slate-900"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="text-xs font-bold text-slate-900">Topic</span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1D4ED8] text-sm text-slate-900"
                >
                  <option>Membership</option>
                  <option>Circles</option>
                  <option>Unity app</option>
                  <option>Payments</option>
                  <option>Other</option>
                </select>
              </label>
            </div>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-900">Your question *</span>
              <textarea
                rows={5}
                required
                placeholder="Tell us what you need help with..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 focus:outline-none focus:border-[#1D4ED8] text-sm text-slate-900"
              />
            </label>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-500 flex items-center gap-1.5">
                <MessageCircle className="size-4 text-emerald-600" />
                Continues directly on official Peers Global WhatsApp
              </span>
              <GalaxyButton type="submit" variant="primary" size="md">
                Continue on WhatsApp
              </GalaxyButton>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
