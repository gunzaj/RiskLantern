import type { PlannedAction, PlanResult } from './types'
import { badgeMeta } from './badges'
import { milestoneLabel } from './milestones'
import { buildLearnPrompt, threatNames } from './prompt'
import { getLocale, t, tp, type Locale } from '../i18n'
import { formatDuration } from './duration'
import { earnedPoints, isActionDone, threatStatus } from './progress'
import { lanternLit, startGlow } from './protections'
import { FILE_MARKER, filePayload } from './restore'
import { TOP_RISKS } from './engine'
import { skipLines } from './skip'
import type { Answers, ThreatStatus } from './types'

function tierLevelName(plan: PlanResult, locale: Locale): string {
  return t(`tier.level.${plan.tier}`, undefined, locale)
}

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// Inline JSON inside <script> must not be able to close the tag early.
function scriptJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

// Short stable fingerprint of the plan's action list, so each distinct plan
// keeps its own progress in the exported file's browser storage.
export function planFingerprint(plan: PlanResult): string {
  let h = 0x811c9dc5
  for (const ch of plan.actions.map((a) => a.id).join('|')) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(36)
}

const MAX_POINTS = 1000

/** The answers behind a plan, and when it was built and last checked. */
export interface SavedAnswers {
  answers: Answers
  basis: Answers
  createdAt?: number
  checkedAt?: number
  incidentAt?: number
}

const step3 = (v: number) => Math.max(1, Math.min(3, Math.round(v)))

function actionHtml(a: PlannedAction, locale: Locale): string {
  const tr = (key: Parameters<typeof t>[0], vars?: Record<string, string | number>) => t(key, vars, locale)
  const warning = a.warning ? `<p class="warning"><b>${esc(tr('task.warning'))}</b> ${esc(a.warning)}</p>` : ''
  const need = a.need ? `<p class="need"><b>${esc(tr('task.need'))}</b> ${esc(a.need)}</p>` : ''
  const learn = (a.learn ?? [])
    .map((l) => `<details class="fold"><summary>${esc(l.q)}</summary><p>${esc(l.a)}</p></details>`)
    .join('')
  const learnBlock = learn ? `<p class="label">${esc(tr('task.new'))}</p>${learn}` : ''
  // Tools with their one-line notes, then the options that ship with the device.
  const toolItems = [
    ...(a.tools ?? []).map(
      (t) =>
        `<li><a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">${esc(t.name)}</a>${
          t.pick ? ` <span class="chip pick">${esc(tr('task.goodPick'))}</span>` : ''
        }${t.note ? ` <span class="note">${esc(t.note)}</span>` : ''}</li>`,
    ),
    ...(a.builtIn ?? []).map(
      (b) => `<li><b>${esc(b.name)}</b>${b.note ? ` <span class="note">${esc(b.note)}</span>` : ''}</li>`,
    ),
  ].join('')
  const hasTools = (a.tools?.length ?? 0) > 0
  const toolsBlock = toolItems
    ? `<p class="label">${esc(a.toolsTitle ?? (hasTools ? tr('task.tools') : tr('task.builtIn')))}</p><ul class="tools">${toolItems}</ul>`
    : ''
  const lookFor = a.lookFor?.length
    ? `<p class="label">${esc(tr('task.lookFor'))}</p><ul class="tools">${a.lookFor.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
    : ''

  // Actions with subtasks get one checkbox per step; the action completes
  // automatically when all of them are ticked. Others keep a single checkbox.
  let checklist: string
  if (a.subtasks?.length) {
    const subs = a.subtasks
      .map(
        (s, i) => `
      <li>
        <label class="sub">
          <input type="checkbox" data-sub="${i}" />
          <span class="box" aria-hidden="true"></span>
          <span class="stext">${esc(s)}</span>
        </label>
      </li>`,
      )
      .join('')
    checklist = `
      <div class="subs-head"><span class="label">${esc(tr('task.stepByStep'))}</span><span class="subs-count" id="count-${esc(a.id)}"></span></div>
      <ol class="subs">${subs}</ol>`
  } else {
    const steps = a.steps.map((s) => `<li>${esc(s)}</li>`).join('')
    checklist = `<p class="label">${esc(tr('task.howTo'))}</p><ol class="steps">${steps}</ol>`
  }

  const box = a.subtasks?.length
    ? ''
    : `<label class="main-label">
        <input type="checkbox" class="main-check" aria-label="${esc(tr('export.markDone', { title: a.title }))}" />
        <span class="box" aria-hidden="true"></span>
      </label>`

  // A tag is written out with its meaning: nothing depends on hovering.
  const badges = a.badges
    .map((b) => {
      const meta = badgeMeta(b, locale)
      return `<p class="tagline"><b>${esc(meta.label)}:</b> ${esc(meta.hint)}</p>`
    })
    .join('')

  return `
  <article class="action" data-id="${esc(a.id)}" data-points="${a.points}">
    <div class="action-row">
      ${box}
      <div class="body">
        <h4 class="title">${esc(a.title)}</h4>
        <p class="facts"><span>${esc(a.time)}</span>${a.points > 0 ? `<span class="pts">${esc(tr('points.plus', { points: a.points }))}</span>` : ''}</p>
        ${badges}
        <p class="why">${esc(a.why)}</p>
        ${need}
        ${warning}
        ${learnBlock}
        ${toolsBlock}${a.id === 'get-hww' ? `<p class="note">${esc(tr('task.trezorDisclosure'))}</p>` : ''}
        ${lookFor}
        ${checklist}
        <details class="fold aiprompt">
          <summary>${esc(tr('export.aiSummary'))}</summary>
          <p class="note">${esc(tr('promptbox.help'))} ${esc(tr('promptbox.note'))}</p>
          <pre>${esc(buildLearnPrompt(a, locale))}</pre>
        </details>
        <p class="meta">${esc(tr('export.defends', { list: threatNames(a.threats, locale).join(', ') }))}</p>
      </div>
    </div>
  </article>`
}

export function buildReportHtml(
  plan: PlanResult,
  done: Record<string, boolean>,
  exportedAt: number = Date.now(),
  locale: Locale = getLocale(),
  /** The answers behind the plan. With them the file can be loaded back into
   *  the app; without them (the sample plan) it is a checklist only. */
  saved?: SavedAnswers,
): string {
  const tr = (key: Parameters<typeof t>[0], vars?: Record<string, string | number>) => t(key, vars, locale)
  const date = new Date(exportedAt).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  // Urgent steps are part of the file too: the step that cannot wait must not
  // be the one thing missing from the copy someone keeps.
  const relevantKeys = new Set<string>()
  ;[...plan.urgentActions, ...plan.actions, ...plan.extras].forEach((a) => {
    relevantKeys.add(a.id)
    a.subtasks?.forEach((_s, i) => relevantKeys.add(`${a.id}:${i}`))
  })
  const carried = Object.fromEntries(
    Object.entries(done).filter(([k, v]) => relevantKeys.has(k) && v),
  )

  // The same ranked risks and statuses as the plan page. The script in the
  // file keeps the status in step as tasks are ticked.
  const STATUSES: ThreatStatus[] = ['needs-work', 'partly', 'covered', 'no-step']
  const topThreats = plan.threats.slice(0, TOP_RISKS)
  const riskData = topThreats.map(({ threat }) => ({
    id: threat.id,
    habits: threatStatus(plan, threat.id, carried).habits,
    actions: plan.actions.filter((a) => a.threats.includes(threat.id)).map((a) => a.id),
  }))
  const threats = topThreats
    .map(
      ({ threat, likelihood, impact }) => `
      <li>
        <strong>${esc(threat.name)}</strong>
        <span class="chips"><span class="chip status" data-risk="${esc(threat.id)}" data-status="${threatStatus(plan, threat.id, carried).status}">${esc(tr(`plan.threat.${threatStatus(plan, threat.id, carried).status}`))}</span><span class="chip likely">${esc(tr(`risk.likely.${step3(likelihood)}` as Parameters<typeof t>[0]))}</span><span class="chip harm">${esc(tr(`risk.harm.${step3(impact)}` as Parameters<typeof t>[0]))}</span></span>
      </li>`,
    )
    .join('')

  const personas = plan.personas.length
    ? `<p class="chips personas">${plan.personas.map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</p>`
    : ''

  const milestones = (['today', 'week', 'later'] as const)
    .map((id) => {
      const actions = plan.actions.filter((a) => a.milestone === id)
      if (actions.length === 0) return ''
      return `<h3>${esc(milestoneLabel(id, locale))} <span>${esc(tr(`milestone.${id}.sub`))}</span></h3>${actions.map((a) => actionHtml(a, locale)).join('')}`
    })
    .join('')

  const urgentHtml = plan.urgentActions.length
    ? `<section class="urgent" aria-labelledby="urgent-label">
<p class="urgent-pill">${esc(tr('plan.emergency.pill'))}</p>
<h2 id="urgent-label">${esc(tr('plan.emergency.title'))}</h2>
<p class="lead">${esc(tr('plan.emergency.sub'))}</p>
${plan.urgentActions.map((a) => actionHtml(a, locale)).join('')}
</section>`
    : ''

  // The optional extra steps and what can be skipped, as on the plan page, so
  // the file is the whole plan and not a part of it.
  const extrasHtml = plan.extras.length
    ? `<h2>${esc(tr('plan.more.title'))}</h2>
<p class="lead">${esc(tr('plan.more.lead'))}</p>
<div class="extras">${plan.extras.map((a) => actionHtml(a, locale)).join('')}</div>`
    : ''
  const skips = skipLines(plan, locale)
  const skipHtml = skips.length
    ? `<section class="skip" aria-labelledby="skip-label">
<h2 id="skip-label">${esc(tr('plan.skip.title'))}</h2>
<p class="lead">${esc(tr('plan.skip.intro'))}</p>
<ul>${skips.map((line) => `<li>${esc(line.text)}</li>`).join('')}</ul>
</section>`
    : ''

  const worriesHtml = plan.worries.length
    ? `<details class="fold worries-wrap">
<summary>${esc(tp('plan.worries.title', plan.worries.length, undefined, locale))}</summary>
<ul class="worries">
${plan.worries
  .map(
    (w) => `  <li>
    <span class="chip ${w.verdict}">${esc(tr(`export.wtag.${w.verdict}`))}</span>
    <span class="wlabel">${esc(w.label)}</span>
    <p>${esc(tr(`export.worry.${w.verdict}`, { rank: w.rank, total: w.total }))}</p>
  </li>`,
  )
  .join('\n')}
</ul>
</details>`
    : ''

  // The score is written into the page itself, so the file never opens on a
  // made-up zero, even before its script has run or when it is only printed.
  const earned0 = earnedPoints(plan.actions, carried)
  const count0 = plan.actions.filter((a) => isActionDone(a, carried)).length

  const totalMinutes = plan.actions.reduce((sum, a) => sum + a.minutes, 0)
  const summary = `${tr('plan.summary', { level: tierLevelName(plan, locale) })} ${tp(
    'plan.summaryTasks',
    plan.actions.length,
    { time: formatDuration(totalMinutes, locale) },
    locale,
  )}`

  // Everything the script inside the file says, in the file's language.
  const TEXT = {
    tasksDone: tr('export.js.tasksDone', { done: '{done}', total: '{total}' }),
    stepsDone: tr('export.js.stepsDone', { done: '{done}', total: '{total}' }),
    stepsComplete: tr('task.progressDone', { done: '{done}', total: '{total}' }),
    valueText: tr('plan.score.valueText', { points: '{points}', max: MAX_POINTS }),
    reset: tr('export.js.reset'),
    status: Object.fromEntries(STATUSES.map((st) => [st, tr(`plan.threat.${st}`)])),
  }
  // Lantern brightness, as on the plan page: habits already in place light
  // part of it, finished tasks light the rest.
  const start = startGlow(plan.protections)
  const lit0 = lanternLit(plan.protections, earned0, MAX_POINTS)
  const inPlace = plan.protections.filter((p) => p.inPlace).length
  const protectionsLine =
    plan.protections.length > 0
      ? `<p class="protections">${esc(tr('export.protections', { n: inPlace, total: plan.protections.length }))}</p>`
      : ''
  // What "Load a saved plan" reads back. Progress ticked in this file later
  // stays in this file.
  const dataBlock = saved
    ? `<script type="application/json" id="${FILE_MARKER}">${scriptJson(
        filePayload(
          {
            answers: saved.answers,
            basis: saved.basis,
            done: { ...done },
            // With its dates, a restored plan is not mistaken for a new one.
            createdAt: saved.createdAt,
            checkedAt: saved.checkedAt,
            incidentAt: saved.incidentAt,
          },
          exportedAt,
        ),
      )}</script>`
    : ''
  const restoreNote = saved ? `<p class="note">${esc(tr('export.restoreNote'))}</p>` : ''

  const html = `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tr('export.docTitle'))}</title>
<style>
  /* Mirrors the app's tokens (src/index.css): same colours, rem type scale,
     three radii. Change both together. */
  :root {
    --paper:#f5f4f0; --surface:#ffffff; --ink:#1c1915; --muted:#625c56; --line:#e2dfd8; --line-strong:#cbc6bd;
    --control:#8a8580; --fill:#eeece6; --accent:#ffb627; --accent-strong:#f09d12; --on-accent:#1c1915;
    --accent-text:#8a5a0c; --accent-bg:#fff6e3; --night:#fffaf0; --night-edge:#f0d9a6; --night-track:#eadec5;
    --on-night:#1c1915; --on-night-muted:#5e574e; --on-night-accent:#8a5a0c;
    --harm:#9a3412; --harm-bg:#fbe6e0; --likely:#7a4f0a; --likely-bg:#fff1d6;
    --good:#2f5a3e; --good-bg:#e1ece3; --good-fill:#3f6f4f; --focus:#8a5a0c;
  }
  
  * { box-sizing:border-box; }
  body { margin:0 auto; max-width:45rem; padding:2rem 1.25rem 6rem; font:1rem/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; color:var(--ink); background:var(--paper); }
  :focus-visible { outline:2px solid var(--focus); outline-offset:2px; }
  header { display:flex; align-items:center; gap:0.5rem; }
  header .logo { width:1.75rem; height:1.75rem; }
  header strong { font-size:1.25rem; }
  .date, .note, .meta { color:var(--muted); font-size:0.875rem; }
  .date { margin:0.25rem 0 1.5rem; }
  h1 { font-size:1.9375rem; line-height:1.15; letter-spacing:-0.02em; margin:0 0 0.5rem; text-wrap:balance; }
  h2 { font-size:1.5625rem; line-height:1.2; letter-spacing:-0.02em; margin:2.5rem 0 0.75rem; text-wrap:balance; }
  h3 { font-size:1.25rem; line-height:1.25; margin:2rem 0 0.75rem; break-after:avoid; }
  h3 span { display:block; font-size:0.875rem; font-weight:400; color:var(--muted); }
  h4 { font-size:1rem; line-height:1.35; margin:0; }
  p { margin:0.5rem 0 0; text-wrap:pretty; }
  .lead { color:var(--muted); }
  .chips { display:flex; flex-wrap:wrap; gap:0.375rem; }
  .chip { display:inline-block; padding:0.1875rem 0.5rem; border-radius:8px; background:var(--fill); color:var(--muted); font-size:0.75rem; font-weight:600; line-height:1.35; white-space:nowrap; }
  .chip.likely, .chip.mid { background:var(--likely-bg); color:var(--likely); }
  .chip.harm, .chip.high { background:var(--harm-bg); color:var(--harm); }
  .chip.low { background:var(--good-bg); color:var(--good); }
  .chip.pick { background:var(--accent); color:var(--on-accent); }
  .personas { margin-top:0.75rem; }
  .scorecard { margin:1.5rem 0; padding:1.25rem; border:1px solid var(--night-edge); border-radius:20px; background:var(--night); color:var(--on-night-muted); }
  .scorecard h2 { margin:0; font-size:0.875rem; letter-spacing:0; color:var(--on-night-muted); }
  .scorehead { display:flex; align-items:center; gap:0.875rem; }
  .lamp { position:relative; flex:none; width:3.5rem; height:3.5rem; }
  .lamp svg { position:relative; width:100%; height:100%; }
  .lamp .glow { position:absolute; inset:-35%; border-radius:50%; background:radial-gradient(circle, rgb(255 182 39 / 0.75), rgb(255 182 39 / 0) 68%); opacity:var(--lit, 0); transition:opacity 220ms ease-out; }
  .lamp .flame { opacity:calc(0.25 + 0.75 * var(--lit, 0)); transform-origin:50% 72%; transform:scale(calc(0.55 + 0.45 * var(--lit, 0))); }
  .protections { font-weight:600; color:var(--on-night); }
  .urgent { margin:1.5rem 0; padding:1rem 1rem 0.25rem; border:1px solid #e7b5a6; border-left:4px solid var(--harm); border-radius:14px; background:#fff9f8; }
  .urgent h2 { margin:0.375rem 0 0; font-size:1.25rem; color:var(--harm); }
  .urgent .lead { margin-bottom:0.75rem; font-size:0.875rem; }
  .urgent-pill { display:inline-block; margin:0; padding:0.1875rem 0.625rem; border-radius:999px; background:var(--harm-bg); color:var(--harm); font-size:0.75rem; font-weight:700; }
  .extras { margin-top:0.75rem; }
  .skip { margin-top:2.5rem; padding:1rem 1.25rem; border:1px dashed var(--line-strong); border-radius:14px; }
  .skip h2 { margin:0; font-size:1.25rem; }
  .skip ul { margin:0.75rem 0 0; padding-left:1.25rem; font-size:0.875rem; }
  .skip li { margin:0.375rem 0; }
  .chip.status { border:1px solid currentColor; }
  .chip.status[data-status="needs-work"] { background:var(--harm-bg); color:var(--harm); }
  .chip.status[data-status="partly"] { background:var(--likely-bg); color:var(--likely); }
  .chip.status[data-status="covered"] { background:var(--good-bg); color:var(--good); }
  .score { margin:0.25rem 0 0; }
  .score b { font-size:2.4375rem; line-height:1; font-weight:800; letter-spacing:-0.02em; color:var(--on-night-accent); font-variant-numeric:tabular-nums; }
  .bar { height:0.5rem; margin:0.75rem 0; border-radius:999px; overflow:hidden; background:var(--night-track); }
  .bar div { height:100%; width:0%; border-radius:999px; background:var(--accent); transition:width 220ms cubic-bezier(0.23,1,0.32,1); }
  .scorecard p { font-size:0.875rem; }
  .scorecard #progress { font-weight:600; color:var(--on-night); }
  .reset { min-height:2.75rem; margin-top:0.5rem; padding:0; border:0; background:none; font:inherit; font-size:0.875rem; font-weight:600; color:var(--on-night-accent); text-decoration:underline; text-underline-offset:3px; cursor:pointer; }
  .scorecard :focus-visible { outline-color:var(--on-night-accent); }
  .threats, .worries { list-style:none; margin:0; padding:0; border:1px solid var(--line); border-radius:14px; background:var(--surface); }
  .threats li { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.375rem 0.75rem; padding:0.75rem 1rem; }
  .threats li + li, .worries li + li { border-top:1px solid var(--line); }
  .fold { border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
  .fold + .fold { border-top:0; }
  .fold summary { min-height:2.75rem; padding:0.625rem 0; font-weight:600; cursor:pointer; }
  .fold > p { margin:0 0 0.75rem; font-size:0.875rem; color:var(--muted); }
  .worries-wrap { margin-top:1rem; }
  .worries { margin-bottom:1rem; }
  .worries li { padding:0.75rem 1rem; }
  .worries p { margin:0.25rem 0 0; font-size:0.875rem; color:var(--muted); }
  .wlabel { font-weight:600; margin-left:0.375rem; }
  .action { margin-bottom:0.75rem; border:1px solid var(--line); border-radius:14px; background:var(--surface); break-inside:avoid; }
  .action-row { display:flex; gap:0.875rem; padding:1rem; }
  .main-label { position:relative; display:flex; cursor:pointer; }
  .action input { position:absolute; opacity:0; pointer-events:none; }
  .action input:focus-visible + .box { outline:2px solid var(--focus); outline-offset:2px; }
  .box { flex:none; width:1.375rem; height:1.375rem; margin-top:0.0625rem; border:1.5px solid var(--control); border-radius:8px; background:var(--surface); }
  .action.done .box, .subs input:checked + .box { background-color:var(--good-fill); border-color:var(--good-fill); background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2.5 7.4 5.6 10.5 11.5 3.9' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-size:0.875rem; background-position:center; background-repeat:no-repeat; }
  .body { flex:1; min-width:0; }
  .action.done .title { text-decoration:line-through; color:var(--muted); }
  .facts { display:flex; gap:1rem; margin:0.25rem 0 0; font-size:0.875rem; color:var(--muted); }
  .pts { font-weight:600; color:var(--accent-text); font-variant-numeric:tabular-nums; }
  .tagline { padding:0.5rem 0.75rem; border-radius:8px; background:var(--accent-bg); font-size:0.875rem; }
  .tagline b { color:var(--accent-text); }
  .why, .need { font-size:0.875rem; }
  .warning { padding:0.5rem 0.75rem; border-radius:8px; background:var(--accent-bg); font-size:0.875rem; }
  .warning b { color:var(--accent-text); }
  .label { margin:1rem 0 0.375rem; font-size:0.875rem; font-weight:700; }
  .tools, .steps { margin:0; padding-left:1.25rem; font-size:0.875rem; }
  .tools li, .steps li { margin:0.375rem 0; }
  .tools a, footer a { color:var(--accent-text); font-weight:600; text-underline-offset:3px; }
  .subs-head { display:flex; align-items:baseline; justify-content:space-between; gap:0.75rem; }
  .subs-count { font-size:0.875rem; color:var(--muted); font-variant-numeric:tabular-nums; }
  .subs { list-style:none; margin:0; padding:0; }
  .subs label.sub { display:flex; gap:0.75rem; align-items:flex-start; min-height:2.75rem; padding:0.625rem 0.5rem; border-radius:8px; cursor:pointer; font-size:0.875rem; }
  @media (hover:hover) { .subs label.sub:hover { background:var(--fill); } }
  .subs input:checked ~ .stext { text-decoration:line-through; color:var(--muted); }
  .stext { flex:1; min-width:0; }
  .aiprompt { margin-top:1rem; }
  .aiprompt pre { margin:0 0 0.75rem; padding:0.75rem; border-radius:8px; background:var(--fill); font:inherit; font-size:0.875rem; color:var(--muted); white-space:pre-wrap; overflow-wrap:anywhere; }
  .help { padding-left:1.25rem; }
  .help li { margin:0.375rem 0; }
  footer { margin-top:2.5rem; font-size:0.875rem; color:var(--muted); }
  .toast { position:fixed; left:50%; bottom:1rem; z-index:10; display:flex; align-items:center; gap:0.5rem; max-width:calc(100% - 2rem); padding:0.25rem 0.375rem 0.25rem 1rem; transform:translateX(-50%); border:1px solid var(--night-edge); border-radius:14px; background:var(--night); color:var(--on-night); box-shadow:0 12px 40px rgb(22 18 14 / 0.18); font-size:0.875rem; }
  .toast[hidden] { display:none; }
  .toast p { margin:0; padding:0.375rem 0; }
  .toast button { min-width:2.75rem; min-height:2.75rem; padding:0 0.875rem; border:0; border-radius:8px; background:none; font:inherit; font-weight:700; color:var(--on-night-accent); cursor:pointer; }
  .toast :focus-visible { outline-color:var(--on-night-accent); }
  @media print {
    body { background:#fff; color:#000; }
    .reset, .toast, .aiprompt { display:none !important; }
    .scorecard { border:1px solid #999; background:#fff; color:#000; }
    .scorecard *, .score b { color:#000 !important; }
    .bar { border:1px solid #999; background:#fff; }
    .bar div { background:#555; }
  }
  @media (prefers-reduced-motion: reduce) { .bar div { transition:none; } }
</style>
</head>
<body>
<header>
  <svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><path d="M23 17c0-6.6 4-10.5 9-10.5S41 10.4 41 17" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/><rect x="16" y="15" width="32" height="7" rx="3.5" fill="#f59e0b"/><circle cx="32" cy="39" r="14" fill="#fbbf24" opacity="0.4"/><path d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/><path d="M32 30.5c3.4 4 5.5 7 5.5 10.1a5.5 5.5 0 1 1-11 0c0-3.1 2.1-6.1 5.5-10.1z" fill="#fb923c"/><path d="M32 36.5c1.8 2.2 2.9 3.8 2.9 5.5a2.9 2.9 0 1 1-5.8 0c0-1.7 1.1-3.3 2.9-5.5z" fill="#fde047"/><rect x="18" y="52.5" width="28" height="6" rx="3" fill="#f59e0b"/></svg>
  <strong>RiskLantern</strong>
</header>
<p class="date">${esc(tr('export.saved', { date }))}</p>
<h1>${esc(tr('plan.h1'))}</h1>
<p class="lead">${esc(summary)}</p>
<p class="lead">${esc(plan.tierSummary)}</p>
${personas}

<section class="scorecard" aria-labelledby="score-label">
  <div class="scorehead">
    <div class="lamp" id="lamp" style="--lit:${lit0.toFixed(3)}" aria-hidden="true"><span class="glow"></span><svg viewBox="0 0 64 64"><path d="M23 17c0-6.6 4-10.5 9-10.5S41 10.4 41 17" fill="none" stroke="#b4690e" stroke-width="4" stroke-linecap="round"/><rect x="16" y="15" width="32" height="7" rx="3.5" fill="#9a6318"/><path d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z" fill="#fef3c7" stroke="#9a6318" stroke-width="2.5"/><g class="flame"><path d="M32 30.5c3.4 4 5.5 7 5.5 10.1a5.5 5.5 0 1 1-11 0c0-3.1 2.1-6.1 5.5-10.1z" fill="#fb923c"/><path d="M32 36.5c1.8 2.2 2.9 3.8 2.9 5.5a2.9 2.9 0 1 1-5.8 0c0-1.7 1.1-3.3 2.9-5.5z" fill="#fde047"/></g><rect x="18" y="52.5" width="28" height="6" rx="3" fill="#9a6318"/></svg></div>
    <div>
      <h2 id="score-label">${esc(tr('plan.score.label'))}</h2>
      <p class="score"><b id="earned">${earned0}</b> ${esc(tr('plan.score.of', { max: MAX_POINTS }))}</p>
    </div>
  </div>
  <div class="bar" id="bar" role="meter" aria-labelledby="score-label" aria-valuemin="0" aria-valuemax="${MAX_POINTS}" aria-valuenow="${earned0}" aria-valuetext="${esc(tr('plan.score.valueText', { points: earned0, max: MAX_POINTS }))}"><div id="fill" style="width:${Math.min(100, (earned0 / MAX_POINTS) * 100)}%"></div></div>
  <p><span id="progress">${esc(tr('export.js.tasksDone', { done: count0, total: plan.actions.length }))}</span> ${esc(tr('plan.score.note'))}</p>
  ${protectionsLine}
  <p>${esc(tr('export.progressNote'))}</p>
  ${restoreNote}
  <button type="button" class="reset" id="reset">${esc(tr('export.reset'))}</button>
</section>

${urgentHtml}

<h2>${esc(tr('plan.heading'))}</h2>
<ul class="threats">${threats}
</ul>

${worriesHtml}

<h2>${esc(tr('plan.tasks'))}</h2>
${milestones}

${extrasHtml}

${skipHtml}

<h2>${esc(tr('plan.help.title'))}</h2>
<ol class="help">
  <li>${esc(tr('plan.help.1'))}</li>
  <li>${esc(tr('plan.help.2'))}</li>
  <li>${esc(tr('plan.help.3'))}</li>
  <li>${esc(tr('plan.help.4'))}</li>
</ol>

<footer>${esc(tr('export.footer'))}</footer>
${dataBlock}

<div class="toast" id="toast" hidden>
  <p role="status" id="toast-msg"></p>
  <button type="button" id="undo">${esc(tr('action.undo'))}</button>
</div>

<script>
(function () {
  var MAX = ${MAX_POINTS};
  var TEXT = ${scriptJson(TEXT)};
  function fmt(s, vars) { return s.replace(/\\{(\\w+)\\}/g, function (m, k) { return k in vars ? vars[k] : m; }); }
  var ACTIONS = ${scriptJson([
    ...plan.urgentActions.map((a) => ({ id: a.id, points: 0, subs: a.subtasks?.length ?? 0, aside: 1 })),
    ...plan.actions.map((a) => ({ id: a.id, points: a.points, subs: a.subtasks?.length ?? 0 })),
    ...plan.extras.map((a) => ({ id: a.id, points: 0, subs: a.subtasks?.length ?? 0, aside: 1 })),
  ])};
  // Urgent and optional steps can be ticked, but the score and the task count
  // are the plan's.
  var TOTAL = ACTIONS.filter(function (a) { return !a.aside; }).length;
  var RISKS = ${scriptJson(riskData)};
  var START = ${start.toFixed(4)};
  var done = ${scriptJson(carried)};
  // One storage slot per plan. Progress saved from this file (or a later
  // export of the same plan) wins; progress from an older export does not.
  var EXPORTED_AT = ${exportedAt};
  var KEY = 'risklantern-exported-plan:${planFingerprint(plan)}';
  var base = EXPORTED_AT;
  try {
    var stored = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (stored && stored.done && stored.base >= EXPORTED_AT) { done = stored.done; base = stored.base; }
  } catch (e) {}

  function save() { try { localStorage.setItem(KEY, JSON.stringify({ base: base, done: done })); } catch (e) {} }

  function isDone(a) {
    if (a.subs) {
      for (var i = 0; i < a.subs; i++) { if (!done[a.id + ':' + i]) return false; }
      return true;
    }
    return !!done[a.id];
  }

  // The score is shown from the first finished task, exactly as in the app:
  // the number, the bar and the count of finished tasks always agree.
  function render() {
    var earned = 0, count = 0;
    document.querySelectorAll('.action').forEach(function (el) {
      var id = el.getAttribute('data-id');
      var a = ACTIONS.find(function (x) { return x.id === id; });
      var complete = isDone(a);
      el.classList.toggle('done', complete);
      var main = el.querySelector('.main-check');
      if (main) main.checked = complete;
      if (a.subs) {
        for (var i = 0; i < a.subs; i++) {
          var input = el.querySelector('input[data-sub="' + i + '"]');
          if (input) input.checked = !!done[id + ':' + i];
        }
        var n = 0;
        for (var j = 0; j < a.subs; j++) { if (done[id + ':' + j]) n++; }
        var label = document.getElementById('count-' + id);
        if (label) label.textContent = fmt(complete ? TEXT.stepsComplete : TEXT.stepsDone, { done: n, total: a.subs });
      }
      if (complete && !a.aside) { earned += parseInt(el.getAttribute('data-points'), 10); count++; }
    });
    var bar = document.getElementById('bar');
    document.getElementById('progress').textContent = fmt(TEXT.tasksDone, { done: count, total: TOTAL });
    document.getElementById('earned').textContent = earned;
    document.getElementById('fill').style.width = Math.min(100, (earned / MAX) * 100) + '%';
    bar.setAttribute('aria-valuenow', earned);
    bar.setAttribute('aria-valuetext', fmt(TEXT.valueText, { points: earned }));
    // Lantern and risk statuses follow the ticks, as on the plan page.
    var share = Math.min(1, Math.max(0, earned / MAX));
    document.getElementById('lamp').style.setProperty('--lit', (START + (1 - START) * Math.pow(share, 0.6)).toFixed(3));
    RISKS.forEach(function (r) {
      var finished = 0;
      r.actions.forEach(function (id) {
        var a = ACTIONS.find(function (x) { return x.id === id; });
        if (a && isDone(a)) finished++;
      });
      var guarded = r.habits > 0 || finished > 0;
      var status = finished < r.actions.length ? (guarded ? 'partly' : 'needs-work') : (guarded ? 'covered' : 'no-step');
      var chip = document.querySelector('[data-risk="' + r.id + '"]');
      if (chip) { chip.setAttribute('data-status', status); chip.textContent = TEXT.status[status]; }
    });
  }

  document.querySelectorAll('.action').forEach(function (el) {
    var id = el.getAttribute('data-id');
    var main = el.querySelector('.main-check');
    if (main) {
      main.addEventListener('change', function (ev) {
        if (ev.target.checked) done[id] = true;
        else delete done[id];
        save();
        render();
      });
    }
    el.querySelectorAll('input[data-sub]').forEach(function (input) {
      input.addEventListener('change', function (ev) {
        var k = id + ':' + input.getAttribute('data-sub');
        if (ev.target.checked) done[k] = true;
        else delete done[k];
        save();
        render();
      });
    });
  });

  // Unchecking everything takes effect at once and can be undone for ten
  // seconds, instead of asking first in a browser dialog.
  var toast = document.getElementById('toast');
  var undoState = null, undoTimer = null;
  function hideToast() { clearTimeout(undoTimer); toast.hidden = true; undoState = null; }
  document.getElementById('reset').addEventListener('click', function () {
    undoState = done;
    done = {};
    save();
    render();
    document.getElementById('toast-msg').textContent = TEXT.reset;
    toast.hidden = false;
    clearTimeout(undoTimer);
    undoTimer = setTimeout(hideToast, 10000);
  });
  document.getElementById('undo').addEventListener('click', function () {
    if (!undoState) return;
    done = undoState;
    save();
    render();
    hideToast();
    document.getElementById('reset').focus();
  });

  render();
})();
</script>
</body>
</html>`

  return html
}

export function exportReport(
  plan: PlanResult,
  done: Record<string, boolean>,
  locale: Locale = getLocale(),
  saved?: SavedAnswers,
  filename = 'risklantern-plan.html',
): void {
  const html = buildReportHtml(plan, done, Date.now(), locale, saved)
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  // Safari starts the download asynchronously; revoking in the same tick can
  // cancel it.
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
