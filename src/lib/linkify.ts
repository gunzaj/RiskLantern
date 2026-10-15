import type { ToolLink } from './types'

export type Segment = { text: string; url?: string }

// What a step might call a tool: its domain ("haveibeenpwned.com") or its
// name without any parenthetical ("Aegis (Android)" → "Aegis").
function aliases(tool: ToolLink): string[] {
  const host = new URL(tool.url).hostname.replace(/^www\./, '')
  const name = tool.name.replace(/\s*\(.*\)\s*$/, '').trim()
  return [host, name].filter((a) => a.length >= 3)
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Splits step text into plain and linked segments, linking the first mention
// of each tool so instructions like "Open haveibeenpwned.com" are clickable
// where they're read. Longer aliases win when they overlap.
export function linkify(text: string, tools: ToolLink[] = []): Segment[] {
  const pairs = tools
    .flatMap((t) => aliases(t).map((alias) => ({ alias, url: t.url })))
    .sort((a, b) => b.alias.length - a.alias.length)
  if (pairs.length === 0) return [{ text }]

  const re = new RegExp(`(?<![\\w.])(${pairs.map((p) => escapeRe(p.alias)).join('|')})(?![\\w])`, 'g')
  const segments: Segment[] = []
  const linked = new Set<string>()
  let last = 0
  for (const m of text.matchAll(re)) {
    const url = pairs.find((p) => p.alias === m[1])!.url
    if (linked.has(url)) continue
    linked.add(url)
    if (m.index > last) segments.push({ text: text.slice(last, m.index) })
    segments.push({ text: m[1], url })
    last = m.index + m[1].length
  }
  if (last < text.length) segments.push({ text: text.slice(last) })
  return segments
}

