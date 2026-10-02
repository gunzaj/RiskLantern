import type { Rec } from './types'

// One high-quality, platform-neutral prompt per task. Generated from the task
// itself so it stays in sync with content edits — no per-task copy to maintain.
// Designed to work pasted into ChatGPT, Claude, Gemini, or any local model.
export function buildLearnPrompt(rec: Rec): string {
  const steps = rec.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')
  const threats = rec.threats.join(', ').replace(/-/g, ' ')
  const tools = rec.tools ?? []

  const toolSection =
    tools.length > 0
      ? [
          ``,
          `Tools I am choosing between:`,
          ...tools.map((t) => `- ${t.name} (${t.url})`),
          ``,
          `Choosing the right tool is where I am most likely to get stuck, so help me decide: ask me what devices and operating systems I use, whether I prefer a free or open-source option or don't mind paying a little for extra features, and which features matter most to me (e.g. ease of use, family sharing, cross-platform sync, audits, support). Then compare the options above on exactly those points, recommend the best fit for me plus one runner-up, and tell me how to get started with your pick.`,
        ]
      : []

  return [
    `I want to learn how to do this security task properly. Act as a patient, plain-language security coach for a non-technical beginner.`,
    ``,
    `My task: "${rec.title}" (about ${rec.time}).`,
    ``,
    `Why it matters: ${rec.why}`,
    ``,
    `The steps I plan to follow:`,
    steps,
    rec.warning ? `` : ``,
    rec.warning ? `Important warning I was given: ${rec.warning}` : ``,
    ``,
    `It defends against: ${threats}.`,
    ...toolSection,
    ``,
    `Please:`,
    `1. Explain in simple terms why this task matters and what goes wrong without it.`,
    tools.length > 0
      ? `2. Help me pick the right tool from the list (ask about my devices, budget, and must-have features first).`
      : `2. Walk me through it step by step, assuming I am a complete beginner.`,
    `3. Walk me through the task step by step, assuming I am a complete beginner.`,
    `4. Warn me about the 2-3 most common mistakes people make with this.`,
    `5. Tell me how to verify I did it correctly when I'm done.`,
    ``,
    `Keep it jargon-free, encouraging, and under ~400 words. Ask me one clarifying question first if my device or situation changes the instructions (e.g. iPhone vs Android, Mac vs Windows).`,
  ]
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
