import { useState } from 'react'
import { buildLearnPrompt } from '../lib/prompt'
import type { Rec } from '../lib/types'

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

export function PromptBox({ rec, compact = false }: { rec: Rec; compact?: boolean }) {
  const [copied, setCopied] = useState(false)
  const prompt = buildLearnPrompt(rec)

  async function onCopy() {
    const ok = await copyText(prompt)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (compact) {
    return (
      <button
        onClick={(e) => {
          e.stopPropagation()
          onCopy()
        }}
        className="inline-flex min-h-11 items-center text-[13px] font-medium text-muted hover:text-ink"
        title="Copy a prompt you can paste into any AI assistant to learn more"
      >
        {copied ? 'Copied ✓' : 'Copy AI prompt'}
      </button>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200/70 bg-surface">
      <div className="flex items-center justify-between gap-3 px-5 pt-4">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
          Learn more with AI
        </p>
        <button
          onClick={onCopy}
          className="shrink-0 rounded-full bg-ink px-4 py-1.5 text-[13px] font-semibold text-paper transition-opacity hover:opacity-85"
        >
          {copied ? 'Copied ✓' : 'Copy prompt'}
        </button>
      </div>
      <p className="px-5 pt-2 text-sm leading-relaxed text-muted">
        Paste this into ChatGPT, Claude, Gemini, or any AI you like for a
        beginner-friendly walkthrough of this exact task.
      </p>
      <div className="px-5 pb-5 pt-3">
        <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl bg-stone-50 p-4 text-[13px] leading-relaxed text-stone-600 ring-1 ring-inset ring-stone-200/60">
          {prompt}
        </pre>
      </div>
    </div>
  )
}
