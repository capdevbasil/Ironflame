'use client'

import { useEffect, useRef, useState } from 'react'

const DURATION = 3500

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

/** Diagonal wedge clip-path growing from top-left → bottom-right */
function getBurnPolygon(t: number): string {
  if (t <= 0) return 'polygon(0% 0%, 0% 0%, 0% 0%)'
  if (t >= 1) return 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'

  const d = t * 200 // diagonal front, 0..200

  const pts: string[] = ['0% 0%']

  const topX = Math.min(d, 100)
  pts.push(`${topX}% 0%`)

  if (d > 100) {
    pts.push('100% 0%')
    const rightY = Math.min(d - 100, 100)
    pts.push(`100% ${rightY}%`)

    if (rightY >= 100) {
      pts.push('100% 100%')
      const botX = Math.min(Math.max(d - 200, 0), 100)
      if (botX > 0) pts.push(`${botX}% 100%`)
    }
  }

  const leftY = Math.min(d, 100)
  if (leftY > 0) pts.push(`0% ${leftY}%`)

  return `polygon(${pts.join(', ')})`
}

/** Endpoints of the fire line on the diagonal burn front */
function getFireLine(t: number, W: number, H: number) {
  const d = t * 2
  if (d <= 1) return { x1: d * W, y1: 0, x2: 0, y2: d * H }
  return { x1: W, y1: (d - 1) * H, x2: (d - 1) * W, y2: H }
}

export default function PageBurnLoader() {
  const [isLoading, setIsLoading] = useState(true)

  const maskRef     = useRef<HTMLDivElement>(null)
  const charRef     = useRef<SVGLineElement>(null)
  const emberRef    = useRef<SVGLineElement>(null)
  const sparksRef   = useRef<SVGGElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const labelRef    = useRef<HTMLDivElement>(null)
  const rafRef      = useRef<number>(0)

  useEffect(() => {
    if (!isLoading) return

    const startTime = performance.now()

    type Spark = {
      el: SVGCircleElement
      x: number; y: number
      vx: number; vy: number
      life: number; decay: number
    }
    let sparks: Spark[] = []

    function spawnSpark(x: number, y: number) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'circle') as SVGCircleElement
      el.setAttribute('r', String(Math.random() * 2.5 + 0.8))
      el.setAttribute('fill', Math.random() > 0.4 ? '#ffaa00' : '#ff4400')
      el.setAttribute('opacity', '0.95')
      sparksRef.current?.appendChild(el)
      sparks.push({
        el, x, y,
        vx: (Math.random() - 0.5) * 3,
        vy: -(Math.random() * 4 + 1),
        life: 1,
        decay: Math.random() * 0.06 + 0.03,
      })
    }

    function updateSparks() {
      sparks = sparks.filter(s => {
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.18
        s.life -= s.decay
        s.el.setAttribute('cx', String(s.x))
        s.el.setAttribute('cy', String(s.y))
        s.el.setAttribute('opacity', String(Math.max(0, s.life * 0.95)))
        if (s.life <= 0) { s.el.remove(); return false }
        return true
      })
    }

    function tick(now: number) {
      const raw = Math.min((now - startTime) / DURATION, 1)
      const t   = easeInOut(raw)

      // Clip polygon — drives the "paper eating away" effect
      if (maskRef.current) {
        maskRef.current.style.clipPath = getBurnPolygon(t)
      }

      // Fire line endpoints
      const W = window.innerWidth
      const H = window.innerHeight
      const fl = getFireLine(t, W, H)

      if (charRef.current) {
        charRef.current.setAttribute('x1', String(fl.x1))
        charRef.current.setAttribute('y1', String(fl.y1))
        charRef.current.setAttribute('x2', String(fl.x2))
        charRef.current.setAttribute('y2', String(fl.y2))
      }
      if (emberRef.current) {
        emberRef.current.setAttribute('x1', String(fl.x1))
        emberRef.current.setAttribute('y1', String(fl.y1))
        emberRef.current.setAttribute('x2', String(fl.x2))
        emberRef.current.setAttribute('y2', String(fl.y2))
      }

      // Sparks along the fire front
      if (raw < 0.97 && Math.random() < 0.55) {
        const frac = Math.random()
        spawnSpark(lerp(fl.x1, fl.x2, frac), lerp(fl.y1, fl.y2, frac))
      }
      updateSparks()

      // Progress bar
      if (progressRef.current) {
        progressRef.current.style.width = `${raw * 100}%`
      }

      // Fade label near the end
      if (labelRef.current && raw > 0.88) {
        labelRef.current.style.opacity = String(1 - (raw - 0.88) / 0.12)
      }

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setIsLoading(false)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [isLoading])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden bg-[#0a0a0a]">

      {/* Ash layer — slightly lighter than base, revealed by the clip polygon */}
      <div
        ref={maskRef}
        className="absolute inset-0 bg-[#1c1c1c]"
        style={{ clipPath: 'polygon(0% 0%, 0% 0%, 0% 0%)' }}
      />

      {/* SVG fire effects */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ pointerEvents: 'none' }}
      >
        <defs>
          <filter id="bl-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feColorMatrix in="b" type="matrix"
              values="4 0 0 0 1  0 1.5 0 0 0.25  0 0 0 0 0  0 0 0 1.4 0"
              result="g" />
            <feMerge>
              <feMergeNode in="g" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="bl-rough" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.03 0.02"
              numOctaves="4" seed="5" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="22"
              xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        {/* Warm char band behind the fire (screen = additive, visible on dark) */}
        <line
          ref={charRef}
          x1="0" y1="0" x2="0" y2="0"
          stroke="#3d1a00"
          strokeWidth="28"
          strokeLinecap="round"
          filter="url(#bl-rough)"
          opacity="0.9"
          style={{ mixBlendMode: 'screen' }}
        />

        {/* Orange ember glow */}
        <line
          ref={emberRef}
          x1="0" y1="0" x2="0" y2="0"
          stroke="#ff6a00"
          strokeWidth="12"
          strokeLinecap="round"
          filter="url(#bl-glow)"
          opacity="0.95"
          style={{ mixBlendMode: 'screen' }}
        />

        {/* Flying sparks */}
        <g ref={sparksRef} />
      </svg>

      {/* Progress + label */}
      <div
        ref={labelRef}
        className="absolute inset-0 flex flex-col items-center justify-center gap-3"
      >
        <div
          className="w-[120px] h-[3px] rounded-full overflow-hidden"
          style={{ background: 'rgba(255,140,66,0.15)' }}
        >
          <div
            ref={progressRef}
            className="h-full rounded-full"
            style={{
              width: '0%',
              background: '#ff6a00',
              boxShadow: '0 0 10px 2px rgba(255,120,20,0.7)',
            }}
          />
        </div>
        <p
          className="text-[11px] tracking-[0.18em] uppercase"
          style={{ color: '#ff8c42', fontFamily: 'monospace' }}
        >
          Igniting…
        </p>
      </div>
    </div>
  )
}