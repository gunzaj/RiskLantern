import type { PlanResult } from './types'
import { CHECKUP_AFTER_DAYS } from './checkupRhythm'
import { SITE_HOST } from './site'
import { getLocale, t, type Locale } from '../i18n'
import { visualLit } from './lantern'

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

function formatIcsUtc(date: Date): string {
  return (
    date.getUTCFullYear() +
    pad2(date.getUTCMonth() + 1) +
    pad2(date.getUTCDate()) +
    'T' +
    pad2(date.getUTCHours()) +
    pad2(date.getUTCMinutes()) +
    pad2(date.getUTCSeconds()) +
    'Z'
  )
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
}

/** Generate a pure client-side RFC 5545 .ics calendar reminder for the 90-day
 *  security checkup. Contains zero personal answers or sensitive data. */
export function buildCheckupIcs(
  plan: PlanResult,
  locale: Locale = getLocale(),
  now: Date = new Date(),
): string {
  const start = new Date(now.getTime())
  // The same rhythm as the check-up the app offers.
  start.setUTCDate(start.getUTCDate() + CHECKUP_AFTER_DAYS)
  start.setUTCHours(10, 0, 0, 0)
  const end = new Date(start.getTime() + 30 * 60 * 1000)

  const summary = t('export.ics.summary', undefined, locale)
  const descLines = [
    t('export.ics.descIntro', { count: plan.actions.length }, locale),
    '',
    t('export.ics.item1', undefined, locale),
    t('export.ics.item2', undefined, locale),
    t('export.ics.item3', undefined, locale),
    t('export.ics.item4', undefined, locale),
  ]
  const uid = `risklantern-checkup-${start.getUTCFullYear()}${pad2(start.getUTCMonth() + 1)}${pad2(start.getUTCDate())}@risklantern.local`

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//RiskLantern//Security Checkup//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatIcsUtc(now)}`,
    `DTSTART:${formatIcsUtc(start)}`,
    `DTEND:${formatIcsUtc(end)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(descLines.join('\n'))}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(summary)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.join('\r\n') + '\r\n'
}

export interface ScoreCardOptions {
  score: number
  maxPoints?: number
  tierLabel: string
  completed: number
  total: number
  brandLabel?: string
  subtitle?: string
  footerNote?: string
  /** Lantern brightness as the plan page shows it (habits plus progress). */
  lit?: number
  /** Short lines under the summary: risks covered, protections in place. */
  statusLines?: string[]
}

/** Draw an anonymized 1200x630 light-mode Shareable Score Card onto a canvas
 *  (zero external requests, zero personal data). */
export function renderScoreCardCanvas(opts: ScoreCardOptions): HTMLCanvasElement {
  const W = 1200
  const H = 630
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  const maxPoints = opts.maxPoints ?? 1000
  const score = Math.max(0, Math.min(maxPoints, Math.round(opts.score)))
  const share = maxPoints > 0 ? score / maxPoints : 0
  const lit = opts.lit ?? visualLit(share)

  // Warm parchment background
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#fffdf8')
  bg.addColorStop(0.6, '#f8f6f0')
  bg.addColorStop(1, '#fff4dc')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Soft outer frame
  ctx.strokeStyle = '#f0d9a6'
  ctx.lineWidth = 3
  roundRect(ctx, 28, 28, W - 56, H - 56, 28)
  ctx.stroke()

  // Warm glow behind arc
  const cx = 360
  const cy = 360
  const halo = ctx.createRadialGradient(cx, cy - 30, 12, cx, cy - 30, 220)
  halo.addColorStop(0, `rgba(255, 182, 39, ${(0.16 + 0.32 * lit).toFixed(3)})`)
  halo.addColorStop(1, 'rgba(255, 182, 39, 0)')
  ctx.fillStyle = halo
  ctx.beginPath()
  ctx.arc(cx, cy - 30, 220, 0, Math.PI * 2)
  ctx.fill()

  // Semicircular arc track (180 deg from left to right)
  const r = 170
  ctx.lineCap = 'round'
  ctx.lineWidth = 22
  ctx.strokeStyle = '#eadec5'
  ctx.beginPath()
  ctx.arc(cx, cy, r, Math.PI, Math.PI * 2, false)
  ctx.stroke()

  // Active score arc gradient
  if (share > 0) {
    const grad = ctx.createLinearGradient(cx - r, cy, cx + r, cy)
    grad.addColorStop(0, '#f59e0b')
    grad.addColorStop(0.5, '#ffb627')
    grad.addColorStop(1, '#3f6f4f')
    ctx.strokeStyle = grad
    ctx.beginPath()
    ctx.arc(cx, cy, r, Math.PI, Math.PI + Math.PI * share, false)
    ctx.stroke()
  }

  // Arc tick dots & labels (0, 500, 1000)
  ctx.fillStyle = '#8a7a62'
  ctx.font = '600 20px system-ui, -apple-system, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('0', cx - r, cy + 38)
  ctx.fillText('500', cx, cy - r - 24)
  ctx.fillText(String(maxPoints), cx + r, cy + 38)

  // Knob on arc
  const angle = Math.PI + Math.PI * share
  const kx = cx + Math.cos(angle) * r
  const ky = cy + Math.sin(angle) * r
  ctx.beginPath()
  ctx.arc(kx, ky, 15, 0, Math.PI * 2)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.lineWidth = 6
  ctx.strokeStyle = '#f09d12'
  ctx.stroke()

  // Lantern centered inside the arc
  drawStaticLantern(ctx, cx, cy - 36, 2.2, lit)

  // Right column typography
  const rx = 620
  ctx.textAlign = 'left'
  ctx.fillStyle = '#8a5a0c'
  ctx.font = '700 24px system-ui, -apple-system, sans-serif'
  ctx.fillText(opts.brandLabel ?? 'risklantern', rx, 128)

  // Live site address, opposite the wordmark in the top-right corner.
  ctx.save()
  ctx.textAlign = 'right'
  ctx.fillStyle = '#5e574e'
  ctx.font = '500 22px system-ui, -apple-system, sans-serif'
  ctx.fillText(SITE_HOST, W - 76, 128)
  ctx.restore()

  // Big score
  ctx.fillStyle = '#8a5a0c'
  ctx.font = '800 108px system-ui, -apple-system, sans-serif'
  const scoreStr = String(score)
  ctx.fillText(scoreStr, rx, 260)
  const scoreWidth = ctx.measureText(scoreStr).width
  ctx.fillStyle = '#5e574e'
  ctx.font = '600 34px system-ui, -apple-system, sans-serif'
  ctx.fillText(`/ ${maxPoints}`, rx + scoreWidth + 16, 255)

  // Tier pill
  ctx.font = '700 24px system-ui, -apple-system, sans-serif'
  const pillText = opts.tierLabel.toUpperCase()
  const pillW = ctx.measureText(pillText).width + 44
  ctx.fillStyle = '#fff1d6'
  ctx.strokeStyle = '#ecc98a'
  ctx.lineWidth = 2
  roundRect(ctx, rx, 294, pillW, 48, 24)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#8a5a0c'
  ctx.fillText(pillText, rx + 22, 326)

  // Tasks summary: wrap longer translations without truncating any text.
  ctx.fillStyle = '#1c1915'
  ctx.font = '600 30px system-ui, -apple-system, sans-serif'
  const subtitle = opts.subtitle ?? `${opts.completed} of ${opts.total} security steps completed`
  const lines: string[] = []
  let line = ''
  for (const word of subtitle.split(/\s+/)) {
    const candidate = line ? line + ' ' + word : word
    if (line && ctx.measureText(candidate).width > W - 76 - rx) {
      lines.push(line)
      line = word
    } else {
      line = candidate
    }
  }
  lines.push(line)
  const top = lines.length > 1 ? 392 : 402
  lines.forEach((text, index) => {
    ctx.fillText(text, rx, top + index * 38)
  })
  // The same risk statuses and protections the plan page shows, as counts.
  // Longer translations shrink to fit the column instead of running into the margin.
  ctx.fillStyle = '#5e574e'
  ;(opts.statusLines ?? []).slice(0, 2).forEach((text, index) => {
    let size = 24
    do ctx.font = `500 ${size}px system-ui, -apple-system, sans-serif`
    while (ctx.measureText(text).width > W - 76 - rx && --size > 16)
    ctx.fillText(text, rx, top + lines.length * 38 + 2 + index * 32)
  })

  // Footer
  ctx.strokeStyle = '#e6e0d3'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(76, 520)
  ctx.lineTo(W - 76, 520)
  ctx.stroke()

  ctx.fillStyle = '#5e574e'
  ctx.font = '500 22px system-ui, -apple-system, sans-serif'
  ctx.fillText(
    opts.footerNote ?? 'Anonymized security score card. Zero personal answers included.',
    76,
    562,
  )

  return canvas
}

export function renderScoreCardDataUrl(opts: ScoreCardOptions): string {
  return renderScoreCardCanvas(opts).toDataURL('image/png')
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

function drawStaticLantern(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  lit: number,
) {
  ctx.save()
  ctx.translate(cx - 32 * scale, cy - 32 * scale)
  ctx.scale(scale, scale)

  // Handle
  ctx.strokeStyle = lit > 0.2 ? '#b4690e' : '#6c645a'
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(23, 17)
  ctx.bezierCurveTo(23, 10.4, 27, 6.5, 32, 6.5)
  ctx.bezierCurveTo(37, 6.5, 41, 10.4, 41, 17)
  ctx.stroke()

  // Glass body
  ctx.beginPath()
  ctx.moveTo(20, 25)
  ctx.lineTo(44, 25)
  ctx.lineTo(41.4, 46.5)
  ctx.quadraticCurveTo(40.9, 51, 36.4, 51)
  ctx.lineTo(27.6, 51)
  ctx.quadraticCurveTo(23.1, 51, 22.6, 46.5)
  ctx.closePath()
  ctx.fillStyle = lit > 0.15 ? '#fef3c7' : '#efe6d4'
  ctx.fill()
  ctx.strokeStyle = '#9a6318'
  ctx.lineWidth = 2.4
  ctx.stroke()

  // Flame
  const fh = 6 + 13 * lit
  const fw = 3.2 + 3.2 * lit
  ctx.beginPath()
  ctx.moveTo(32, 46 - fh)
  ctx.bezierCurveTo(32 + fw, 46 - fh * 0.4, 32 + fw, 46, 32, 46)
  ctx.bezierCurveTo(32 - fw, 46, 32 - fw, 46 - fh * 0.4, 32, 46 - fh)
  ctx.fillStyle = '#fb923c'
  ctx.fill()

  ctx.beginPath()
  ctx.moveTo(32, 46 - fh * 0.58)
  ctx.bezierCurveTo(32 + fw * 0.5, 46 - fh * 0.25, 32 + fw * 0.5, 46, 32, 46)
  ctx.bezierCurveTo(32 - fw * 0.5, 46, 32 - fw * 0.5, 46 - fh * 0.25, 32, 46 - fh * 0.58)
  ctx.fillStyle = '#fde047'
  ctx.fill()

  // Metal cap & base
  ctx.fillStyle = '#9a6318'
  roundRect(ctx, 16, 16, 32, 7, 3.5)
  ctx.fill()
  roundRect(ctx, 18, 52, 28, 6, 3)
  ctx.fill()

  ctx.restore()
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
