'use client'

import React, { useEffect, useRef } from 'react'
import { GalaxyButton } from '@/components/ui/galaxy-button'
import { handleSmartAppDownload } from '@/lib/utils/app-link'

declare global {
  interface Window {
    THREE?: any
  }
}

export function NotFound3DClient() {
  const stageRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<SVGSVGElement>(null)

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

      // 3D emblem is sampled from the same SVG as the 404 logo so the two always match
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

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_72%_45%,#EFF6FF_0%,#FAFBFD_45%,#FFFFFF_75%)] text-slate-900 font-sans min-h-[calc(100vh-5rem)] flex items-center">
      <style>{`
        @keyframes pgCoinSpin {
          0%, 100% { transform: rotateY(-28deg) rotateX(8deg); }
          50% { transform: rotateY(28deg) rotateX(-8deg); }
        }
        .pg-404-coin {
          animation: pgCoinSpin 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pg-404-coin {
            animation: none !important;
          }
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
          {/* Left Copy & 404 Mark (uses display:contents on mobile so 3D stage sits above description) */}
          <div className="contents lg:flex lg:flex-col lg:items-start lg:col-span-5 lg:text-left">
            <div className="order-1 lg:order-none text-center lg:text-left flex flex-col items-center lg:items-start">
            <div
              className="flex items-center justify-center lg:justify-start font-sans font-extrabold leading-none tracking-[-0.04em] text-[#0F172A] text-[clamp(88px,13vw,184px)] select-none"
              style={{ perspective: '700px' }}
              role="img"
              aria-label="404"
            >
              <span>4</span>
              <svg
                ref={markRef}
                viewBox="221 116 1488 1702"
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="30"
                className="pg-404-coin w-[0.82em] h-[0.88em] mx-[0.04em]"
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
              <span>4</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-slate-950 mt-3">
              This Connection{' '}
              <span className="block brand-gradient-text">Couldn&apos;t Be Found</span>
            </h1>

            <div className="h-1 w-20 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#E11D48] mt-6 lg:mb-5" />
            </div>

            <div className="order-3 lg:order-none text-center lg:text-left flex flex-col items-center lg:items-start">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-[44ch] mb-8">
              The page you&apos;re looking for isn&apos;t here, but you&apos;re still part of a community that believes in meaningful connections and never building alone.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <GalaxyButton href="/" variant="gradient-white" size="lg">
                Back to Home
              </GalaxyButton>
              <GalaxyButton
                href="unity.peersglobal.com://circles"
                onClick={(e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) =>
                  handleSmartAppDownload(e, 'unity.peersglobal.com://circles')
                }
                variant="white-gradient"
                size="lg"
              >
                Join Circle
              </GalaxyButton>
            </div>
            </div>
          </div>

          {/* Right 3D WebGL Emblem Stage */}
          <div className="order-2 lg:order-none lg:col-span-7">
            <div
              ref={stageRef}
              aria-hidden="true"
              className="relative w-full h-[340px] sm:h-[440px] lg:h-[min(66vh,620px)] touch-pan-y"
            />
          </div>
        </div>
      </div>

    </section>
  )
}
