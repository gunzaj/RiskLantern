import { THREATS } from '../content/threats'
import { getLocale, t, type Locale } from '../i18n'
import { localizeThreat } from '../i18n/content'
import type { Rec } from './types'

// The names of the threats a task defends against, in the reader's language.
export function threatNames(ids: string[], locale: Locale = getLocale()): string[] {
  return ids.flatMap((id) => {
    const threat = THREATS.find((t) => t.id === id)
    return threat ? [localizeThreat(threat, locale).name] : []
  })
}

// One high-quality, platform-neutral prompt per task. Generated from the task
// itself so it stays in sync with content edits — no per-task copy to maintain.
// Designed to work pasted into ChatGPT, Claude, Gemini, or any local model.
// The wording comes from the UI dictionary, so the prompt is written in the
// reader's language and the AI answers in it. `rec` should already be localized
// (plan actions are); only the template is translated here.
export function buildLearnPrompt(rec: Rec, locale: Locale = getLocale()): string {
  const tr = (key: Parameters<typeof t>[0], vars?: Record<string, string | number>) => t(key, vars, locale)
  const steps = rec.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')
  const threats = threatNames(rec.threats, locale).join(', ')
  const tools = rec.tools ?? []

  const toolSection =
    tools.length > 0
      ? [``, tr('prompt.toolsHead'), ...tools.map((tool) => `- ${tool.name} (${tool.url})`), ``, tr('prompt.toolsAsk')]
      : []

  const asks =
    tools.length > 0
      ? [tr('prompt.ask.pick'), tr('prompt.ask.walk'), tr('prompt.ask.mistakes'), tr('prompt.ask.verify')]
      : [tr('prompt.ask.walk'), tr('prompt.ask.mistakes'), tr('prompt.ask.verify')]

  return [
    tr('prompt.intro'),
    ``,
    tr('prompt.task', { title: rec.title, time: rec.time }),
    ``,
    tr('prompt.why', { why: rec.why }),
    ``,
    tr('prompt.steps'),
    steps,
    ...(rec.warning ? [``, tr('prompt.warning', { warning: rec.warning })] : []),
    ``,
    tr('prompt.defends', { threats }),
    ...toolSection,
    ``,
    tr('prompt.please'),
    `1. ${tr('prompt.ask.explain')}`,
    ...asks.map((ask, i) => `${i + 2}. ${ask}`),
    ``,
    tr('prompt.outro'),
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
