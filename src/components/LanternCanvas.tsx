import { useEffect, useRef } from 'react'
import { visualLit } from '../lib/lantern'
import { motionFactor, useMotionMode } from '../lib/motionMode'

interface Ember {
  x: number
  y: number
  v: number
  s: number
  p: number
}

function mixHex(a: string, b: string, k: number): string {
  const pa = [parseInt(a.slice(0, 2), 16), parseInt(a.slice(2, 4), 16), parseInt(a.slice(4, 6), 16)]
  const pb = [parseInt(b.slice(0, 2), 16), parseInt(b.slice(2, 4), 16), parseInt(b.slice(4, 6), 16)]
  return `rgb(${Math.round(pa[0] + (pb[0] - pa[0]) * k)},${Math.round(pa[1] + (pb[1] - pa[1]) * k)},${Math.round(pa[2] + (pb[2] - pa[2]) * k)})`
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

/** Living 2D <canvas> lantern flame that grows and brightens with the score
 *  and respects Full / Subtle / Reduced motion + prefers-reduced-motion. */
export function LanternCanvas({
  share,
  className = '',
}: {
  share: number
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const shareRef = useRef(share)
  const mode = useMotionMode()
  const modeRef = useRef(mode)

  useEffect(() => {
    shareRef.current = share
    modeRef.current = mode
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let lit = visualLit(shareRef.current)
    let raf = 0
    let last = performance.now()
    let visible = true

    const embers: Ember[] = Array.from({ length: 9 }, (_, i) => ({
      x: ((i % 5) - 2) * 3.2,
      y: (i * 2.7) % 24,
      v: 9 + (i % 4) * 3.5,
      s: 1 + (i % 3) * 0.45,
      p: i * 0.9,
    }))

    function drawFrame(dt: number, t: number) {
      if (!canvas || !ctx) return
      const rect = canvas.getBoundingClientRect()
      const w = rect.width || 96
      const h = rect.height || 96
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const W = Math.max(1, Math.round(w * dpr))
      const H = Math.max(1, Math.round(h * dpr))
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W
        canvas.height = H
      }

      const mf = motionFactor(modeRef.current)
      const target = visualLit(shareRef.current)
      lit = mf === 0 ? target : lit + (target - lit) * Math.min(1, dt * 5)

      const s = Math.min(w, h) / 64
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2

      // Warm radial halo
      const pulse = mf > 0 ? Math.sin(t * 2.6) * 0.04 * mf : 0
      const haloR = (22 + 14 * lit) * s
      const halo = ctx.createRadialGradient(cx, cy + 3 * s, 2, cx, cy + 3 * s, haloR)
      halo.addColorStop(0, `rgba(255,182,39,${(0.14 + 0.42 * lit + pulse).toFixed(3)})`)
      halo.addColorStop(1, 'rgba(255,182,39,0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(cx, cy + 3 * s, haloR, 0, Math.PI * 2)
      ctx.fill()

      ctx.save()
      ctx.translate(cx - 32 * s, cy - 32 * s)
      ctx.scale(s, s)

      // Handle
      ctx.strokeStyle = mixHex('625c56', 'b4690e', lit)
      ctx.lineWidth = 4
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(23, 17)
      ctx.bezierCurveTo(23, 10.4, 27, 6.5, 32, 6.5)
      ctx.bezierCurveTo(37, 6.5, 41, 10.4, 41, 17)
      ctx.stroke()

      // Glass chamber
      const glassPath = () => {
        ctx.beginPath()
        ctx.moveTo(20, 25)
        ctx.lineTo(44, 25)
        ctx.lineTo(41.4, 46.5)
        ctx.quadraticCurveTo(40.9, 51, 36.4, 51)
        ctx.lineTo(27.6, 51)
        ctx.quadraticCurveTo(23.1, 51, 22.6, 46.5)
        ctx.closePath()
      }

      glassPath()
      ctx.fillStyle = mixHex('efe6d4', 'fef3c7', lit)
      ctx.fill()

      ctx.save()
      glassPath()
      ctx.clip()

      // Inner warm glow
      const ig = ctx.createRadialGradient(32, 44, 1, 32, 40, 18)
      ig.addColorStop(0, `rgba(255,246,207,${(0.35 + 0.65 * lit).toFixed(2)})`)
      ig.addColorStop(0.6, `rgba(255,199,84,${(0.15 + 0.45 * lit).toFixed(2)})`)
      ig.addColorStop(1, 'rgba(255,182,39,0)')
      ctx.fillStyle = ig
      ctx.fillRect(18, 24, 28, 28)

      // Living flame (outer + inner core)
      const sway = mf > 0 ? Math.sin(t * 5.2) * 1.3 * mf + Math.sin(t * 9.1) * 0.6 * mf : 0
      const stretch = mf > 0 ? Math.sin(t * 7.3) * 1.1 * mf : 0
      const fh = 6.5 + 13.5 * lit + stretch
      const fw = 3.2 + 3.4 * lit

      ctx.beginPath()
      ctx.moveTo(32 + sway, 46 - fh)
      ctx.bezierCurveTo(32 + fw + sway * 0.3, 46 - fh * 0.42, 32 + fw, 46, 32, 46)
      ctx.bezierCurveTo(32 - fw, 46, 32 - fw + sway * 0.3, 46 - fh * 0.42, 32 + sway, 46 - fh)
      ctx.fillStyle = '#fb923c'
      ctx.fill()

      ctx.beginPath()
      ctx.moveTo(32 + sway * 0.55, 46 - fh * 0.58)
      ctx.bezierCurveTo(32 + fw * 0.52, 46 - fh * 0.25, 32 + fw * 0.52, 46, 32, 46)
      ctx.bezierCurveTo(32 - fw * 0.52, 46, 32 - fw * 0.52, 46 - fh * 0.25, 32 + sway * 0.55, 46 - fh * 0.58)
      ctx.fillStyle = '#fde047'
      ctx.fill()

      // Rising ember motes
      if (mf > 0 && lit > 0.08) {
        for (const e of embers) {
          e.y += e.v * dt * mf * (0.6 + 0.8 * lit)
          if (e.y > 24) e.y -= 24
          const alpha = Math.sin((e.y / 24) * Math.PI) * (0.35 + 0.55 * lit) * mf
          const ex = 32 + e.x * 0.75 + Math.sin(t * 2.5 + e.p) * 2.2
          const ey = 46 - e.y
          ctx.fillStyle = `rgba(255,214,102,${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(ex, ey, e.s * (0.7 + 0.35 * lit), 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.restore()

      // Glass outline & metal cap/base
      glassPath()
      ctx.strokeStyle = mixHex('8a8580', '9a6318', lit)
      ctx.lineWidth = 2.4
      ctx.stroke()

      ctx.fillStyle = mixHex('6e675e', '9a6318', lit)
      roundRect(ctx, 16, 16, 32, 7, 3.5)
      ctx.fill()
      roundRect(ctx, 18, 52, 28, 6, 3)
      ctx.fill()

      ctx.restore()
    }

    function loop(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000))
      last = now
      if (visible) drawFrame(dt, now / 1000)
      if (motionFactor(modeRef.current) > 0 && visible) {
        raf = requestAnimationFrame(loop)
      } else {
        raf = 0
      }
    }

    const io =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(
            (entries) => {
              visible = entries.some((e) => e.isIntersecting)
              if (visible && !raf) {
                last = performance.now()
                raf = requestAnimationFrame(loop)
              }
            },
            { threshold: 0.01 },
          )
        : null
    io?.observe(canvas)

    // Always draw at least one crisp frame immediately
    drawFrame(0.016, performance.now() / 1000)
    if (motionFactor(modeRef.current) > 0) {
      raf = requestAnimationFrame(loop)
    }

    return () => {
      if (raf) cancelAnimationFrame(raf)
      io?.disconnect()
    }
  }, [mode, share])

  return (
    <canvas
      ref={canvasRef}
      data-lamp=""
      className={`lantern-canvas ${className}`}
      aria-hidden="true"
    />
  )
}
