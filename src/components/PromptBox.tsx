import { useState } from 'react'
import { buildLearnPrompt } from '../lib/prompt'
import { useT } from '../i18n'
import type { Rec } from '../lib/types'
import { Icon } from './Icon'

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

/** A ready-made question for any AI assistant about one task. The prompt is
 *  built from the task alone, so it never contains the user's answers; the
 *  note under the button says so, and a test keeps it true. */
export function PromptBox({ rec }: { rec: Rec }) {
  const { t, locale } = useT()
  const [copied, setCopied] = useState(false)
  const prompt = buildLearnPrompt(rec, locale)

  async function onCopy() {
    const ok = await copyText(prompt)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="rounded-card border border-line bg-surface p-4">
      <h3 className="text-body font-semibold">{t('promptbox.learn')}</h3>
      <p className="mt-1 text-meta text-muted">{t('promptbox.help')}</p>
      <button type="button" onClick={onCopy} className="btn btn-secondary mt-3 max-w-full whitespace-normal text-left">
        <Icon name={copied ? 'check' : 'copy'} className="icon-sm" />
        <span aria-live="polite">{copied ? t('promptbox.copied') : t('promptbox.copy')}</span>
      </button>
      <p className="mt-2 text-caption text-muted">{t('promptbox.note')}</p>
      {/* A box that scrolls has to be reachable by keyboard to be scrolled. */}
      <pre
        tabIndex={0}
        role="group"
        aria-label={t('promptbox.copy')}
        className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-control bg-fill p-3 font-sans text-meta text-muted [overflow-wrap:anywhere]"
      >
        {prompt}
      </pre>
    </div>
  )
}
