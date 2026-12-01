import type { PlannedAction, PlanResult } from './types'
import { badgeMeta } from './badges'
import { milestoneLabel } from './milestones'
import { scoreUnlockThreshold } from './progress'
import { buildLearnPrompt, threatNames } from './prompt'
import { getLocale, t, tp, type Locale } from '../i18n'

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

function actionHtml(a: PlannedAction, locale: Locale): string {
  const tr = (key: Parameters<typeof t>[0], vars?: Record<string, string | number>) => t(key, vars, locale)
  const warning = a.warning ? `<p class="warning">${esc(a.warning)}</p>` : ''
  const need = a.need ? `<p class="need"><b>${esc(tr('task.need'))}</b> ${esc(a.need)}</p>` : ''
  const learn = (a.learn ?? [])
    .map((l) => `<details class="learn"><summary>${esc(l.q)}</summary><p>${esc(l.a)}</p></details>`)
    .join('')
  const learnBlock = learn ? `<p class="help-label">${esc(tr('task.new'))}</p>${learn}` : ''
  // Tools with their one-line notes, then the options that ship with the device.
  const toolItems = [
    ...(a.tools ?? []).map(
      (t) =>
        `<li><a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">${esc(t.name)} &nearr;</a>${
          t.pick ? ` <span class="pick">${esc(tr('task.goodPick'))}</span>` : ''
        }${t.note ? ` <span class="note">${esc(t.note)}</span>` : ''}</li>`,
    ),
    ...(a.builtIn ?? []).map(
      (b) => `<li><b>${esc(b.name)}</b>${b.note ? ` <span class="note">${esc(b.note)}</span>` : ''}</li>`,
    ),
  ].join('')
  const hasTools = (a.tools?.length ?? 0) > 0
  const toolsBlock = toolItems
    ? `<p class="help-label">${esc(a.toolsTitle ?? (hasTools ? tr('task.tools') : tr('task.builtIn')))}</p><ul class="tools">${toolItems}</ul>`
    : ''
  const lookFor = a.lookFor?.length
    ? `<p class="help-label">${esc(tr('task.lookFor'))}</p><ul class="lookfor">${a.lookFor.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`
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
          <span class="stext"><span class="snum">${i + 1}</span> ${esc(s)}</span>
        </label>
      </li>`,
      )
      .join('')
    checklist = `
      <div class="subs-head"><span class="subs-label">${esc(tr('task.stepByStep'))}</span><span class="subs-count" id="count-${esc(a.id)}"></span></div>
      <ol class="subs">${subs}</ol>`
  } else {
    const steps = a.steps.map((s) => `<li>${esc(s)}</li>`).join('')
    checklist = `<ol class="steps">${steps}</ol>`
  }

  const box = a.subtasks?.length
    ? ''
    : `<label class="main-label">
        <input type="checkbox" class="main-check" aria-label="${esc(tr('export.markDone', { title: a.title }))}" />
        <span class="box main-box" aria-hidden="true"></span>
      </label>`

  return `
  <article class="action" data-id="${esc(a.id)}" data-points="${a.points}">
    <div class="action-row">
      ${box}
      <div class="body">
        <h3><span class="title">${esc(a.title)}</span>
          ${a.badges.map((b) => `<span class="badge" title="${esc(badgeMeta(b, locale).hint)}">${esc(badgeMeta(b, locale).label)}</span>`).join('')}
          <span class="pts">${esc(tr('export.pts', { points: a.points }))}</span>
          <span class="time">${esc(a.time)}</span>
        </h3>
        <p class="why">${esc(a.why)}</p>
        ${need}
        ${warning}
        ${learnBlock}
        ${toolsBlock}
        ${lookFor}
        ${checklist}
        <details class="aiprompt">
          <summary>${esc(tr('export.aiSummary'))}</summary>
          <p class="aiprompt-help">${esc(tr('promptbox.help'))}</p>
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
): string {
  const tr = (key: Parameters<typeof t>[0], vars?: Record<string, string | number>) => t(key, vars, locale)
  const date = new Date(exportedAt).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const threats = plan.threats
    .slice(0, 3)
    .map(
      ({ threat }, i) => `
      <li>
        <strong><span class="tnum">${String(i + 1).padStart(2, '0')}</span> ${esc(threat.name)}</strong>
      </li>`,
    )
    .join('')

  const personas = plan.personas.length
    ? `<p class="personas">${esc(plan.personas.join(' · '))}</p>`
    : ''

  const milestones = (['today', 'week', 'later'] as const)
    .map((id) => {
      const actions = plan.actions.filter((a) => a.milestone === id)
      if (actions.length === 0) return ''
      return `<h2>${esc(milestoneLabel(id, locale))}</h2>${actions.map((a) => actionHtml(a, locale)).join('')}`
    })
    .join('')

  const worriesHtml = plan.worries.length
    ? `<details class="worries-wrap">
<summary>${esc(tr('plan.worries.title'))} <span>${esc(tp('plan.worries.count', plan.worries.length, undefined, locale))}</span></summary>
<ul class="worries">
${plan.worries
  .map(
    (w) => `  <li>
    <span class="wtag ${w.verdict}">${esc(tr(`export.wtag.${w.verdict}`))}</span>
    <span class="wlabel">${esc(w.label)}</span>
    <p>${esc(tr(`export.worry.${w.verdict}`, { rank: w.rank, total: w.total }))}</p>
  </li>`,
  )
  .join('\n')}
</ul>
</details>`
    : ''

  const relevantKeys = new Set<string>()
  plan.actions.forEach((a) => {
    relevantKeys.add(a.id)
    a.subtasks?.forEach((_s, i) => relevantKeys.add(`${a.id}:${i}`))
  })
  const carried = Object.fromEntries(
    Object.entries(done).filter(([k, v]) => relevantKeys.has(k) && v),
  )

  const threshold = scoreUnlockThreshold(plan.actions)

  // Everything the script inside the file says, in the file's language. The
  // lock message has two plural forms; the script picks one by count, using
  // this locale's plural rules (decided here, since the file runs offline).
  const lockedForms = (n: number) => tp('export.js.locked', n, { n: '{n}' }, locale)
  const TEXT = {
    tasksDone: tr('export.js.tasksDone', { done: '{done}', total: '{total}' }),
    stepsDone: tr('export.js.stepsDone', { done: '{done}', total: '{total}' }),
    complete: tr('export.js.complete'),
    lockedOne: lockedForms(1),
    lockedOther: lockedForms(2),
    confirm: tr('export.js.confirm'),
  }

  const html = `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(tr('export.docTitle'))}</title>
<style>
  :root { --amber:#f59e0b; --ink:#1c1917; --muted:#6d6761; --line:#e7e5e4; }
  * { box-sizing:border-box; }
  body { margin:0 auto; max-width:720px; padding:32px 20px 80px; font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; color:var(--ink); background:#faf9f5; }
  header { display:flex; align-items:center; gap:8px; margin-bottom:8px; }
  header .logo { width:28px; height:28px; }
  header strong { font-size:18px; }
  .date { color:var(--muted); font-size:13px; margin-bottom:24px; }
  h1 { font-size:26px; letter-spacing:-0.02em; margin:0 0 4px; }
  h2 { font-size:19px; margin:36px 0 12px; padding-bottom:6px; border-bottom:2px solid var(--amber); }
  .scorecard { background:#fff; border:1px solid var(--line); border-radius:16px; padding:20px; margin:20px 0; }
  .score { font-size:34px; font-weight:900; letter-spacing:-0.02em; }
  .score span { font-size:15px; font-weight:600; color:var(--muted); }
  .score.locked { color:var(--muted); }
  .lockmsg { margin:6px 0 0; font-size:14px; color:var(--muted); }
  .bar { height:10px; background:#f5f5f4; border-radius:99px; overflow:hidden; margin:10px 0 8px; }
  .bar div { height:100%; width:0%; background:var(--amber); border-radius:99px; transition:width .3s; }
  .tier { font-size:14px; color:var(--muted); margin:0; }
  .eyebrow { font-size:11px; font-weight:700; letter-spacing:.14em; text-transform:uppercase; color:#96620f; margin:0 0 6px; }
  .personas { font-size:13px; color:var(--muted); margin:8px 0 0; }
  .threats { list-style:none; margin:16px 0 8px; padding:4px 20px; background:#fff; border:1px solid var(--line); border-radius:16px; }
  .threats li { margin:0; padding:12px 0; border-bottom:1px solid var(--line); }
  .threats li:last-child { border-bottom:none; }
  .tnum { font-size:11px; color:var(--muted); margin-right:8px; }
  .worries-wrap { margin:16px 0 8px; background:#fff; border:1px solid var(--line); border-radius:16px; padding:14px 20px; }
  .worries-wrap summary { cursor:pointer; font-size:14px; font-weight:700; }
  .worries-wrap summary span { font-weight:400; color:var(--muted); }
  .worries li { margin:0; padding:14px 20px; border-bottom:1px solid var(--line); }
  .worries li:last-child { border-bottom:none; }
  .worries p { margin:4px 0 0; font-size:14px; color:var(--muted); }
  .wtag { display:inline-block; vertical-align:middle; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; margin-right:8px; padding:2px 8px; border-radius:99px; }
  .wtag.high { background:var(--amber); color:var(--ink); }
  .wtag.mid { background:#f5f5f4; color:var(--muted); }
  .wtag.low { background:#dfebe1; color:#2c4f38; }
  .wlabel { font-weight:600; }
  .action { background:#fff; border:1px solid var(--line); border-radius:16px; margin-bottom:12px; transition:opacity .2s; }
  .action.done { opacity:.55; }
  .main-label { position:relative; display:flex; cursor:pointer; }
  .action input { position:absolute; opacity:0; pointer-events:none; }
  .action input:focus-visible + .box { outline:2px solid var(--amber); outline-offset:2px; }
  .box { flex:none; width:22px; height:22px; margin-top:2px; border:2px solid #8a8580; border-radius:99px; background:#fff; }
  .action.done .box { background:#16a34a; border-color:#16a34a; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2 6l3 3 5-6' fill='none' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"); background-size:12px; background-position:center; background-repeat:no-repeat; }
  .body { min-width:0; }
  h3 { margin:0; font-size:16px; }
  .action.done .title { text-decoration:line-through; color:var(--muted); }
  .pts, .time { display:inline-block; vertical-align:middle; font-size:11px; font-weight:700; margin-left:6px; padding:2px 8px; border-radius:99px; }
  .pts { color:#b45309; background:#fef3c7; }
  .time { color:var(--muted); background:#f5f5f4; font-weight:500; }
  .badge { display:inline-block; vertical-align:middle; font-size:11px; font-weight:700; margin-left:6px; padding:2px 8px; border-radius:99px; background:#e6ede2; color:#445c3b; }
  .why { margin:8px 0 0; font-size:14px; color:#57534e; }
  .warning { margin:10px 0 0; font-size:13px; color:#b45309; background:#fef3c7; border-radius:10px; padding:8px 12px; }
  .need { margin:8px 0 0; font-size:14px; color:#57534e; }
  .help-label { margin:14px 0 6px; font-size:11px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); }
  .learn { margin:0 0 6px; border:1px solid var(--line); border-radius:10px; padding:8px 12px; }
  .learn summary { cursor:pointer; font-size:14px; font-weight:600; }
  .learn p { margin:6px 0 2px; font-size:14px; color:#57534e; }
  .tools, .lookfor { margin:0; padding-left:20px; font-size:14px; color:#44403c; }
  .tools li, .lookfor li { margin:5px 0; }
  .tools .note { color:var(--muted); }
  .pick { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.06em; padding:2px 7px; border-radius:99px; background:var(--amber); color:var(--ink); }
  .steps { margin:12px 0 0; padding-left:20px; font-size:14px; color:#44403c; }
  .steps li { margin:6px 0; }
  .action-row { display:flex; gap:14px; padding:18px; }
  .subs-head { display:flex; align-items:baseline; justify-content:space-between; gap:10px; margin:16px 0 6px; padding-top:12px; border-top:1px solid var(--line); }
  .subs-label { font-size:11px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); }
  .subs-count { font-size:12px; font-weight:600; color:#445c3b; }
  .subs { list-style:none; margin:0; padding:0; }
  .subs li { margin:0; }
  .subs label.sub { display:flex; gap:12px; align-items:flex-start; padding:9px 10px; border-radius:10px; cursor:pointer; font-size:14px; color:#44403c; }
  .subs label.sub:hover { background:#f5f5f4; }
  .action.done .subs .box, .subs input:checked + .box { background:#3f6f4f; border-color:#3f6f4f; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2 6l3 3 5-6' fill='none' stroke='white' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"); background-size:12px; background-position:center; background-repeat:no-repeat; }
  .subs input:checked ~ .stext { text-decoration:line-through; color:var(--muted); }
  .snum { font-weight:700; font-size:11px; color:var(--muted); margin-right:4px; }
  .stext { flex:1; min-width:0; }
  .meta { margin:12px 0 0; font-size:12px; color:var(--muted); }
  .meta a { color:var(--muted); }
  .aiprompt { margin:12px 0 0; border:1px solid var(--line); border-radius:10px; padding:10px 12px; background:#fbfaf8; }
  .aiprompt summary { cursor:pointer; font-size:13px; font-weight:700; }
  .aiprompt-help { margin:6px 0 8px; font-size:12px; color:var(--muted); }
  .aiprompt pre { margin:0; padding:10px; background:#fff; border:1px solid var(--line); border-radius:8px; font-size:12px; line-height:1.55; white-space:pre-wrap; font-family:inherit; color:#44403c; }
  footer { margin-top:40px; font-size:12px; color:var(--muted); text-align:center; }
  button.reset { margin-top:16px; font-size:12px; color:var(--muted); background:none; border:none; cursor:pointer; text-decoration:underline; }
</style>
</head>
<body>
<header>
  <svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><path d="M23 17c0-6.6 4-10.5 9-10.5S41 10.4 41 17" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/><rect x="16" y="15" width="32" height="7" rx="3.5" fill="#f59e0b"/><circle cx="32" cy="39" r="14" fill="#fbbf24" opacity="0.4"/><path d="M20 25h24l-2.6 21.5a5 5 0 0 1-4.97 4.5h-8.86a5 5 0 0 1-4.97-4.5L20 25z" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/><path d="M32 30.5c3.4 4 5.5 7 5.5 10.1a5.5 5.5 0 1 1-11 0c0-3.1 2.1-6.1 5.5-10.1z" fill="#fb923c"/><path d="M32 36.5c1.8 2.2 2.9 3.8 2.9 5.5a2.9 2.9 0 1 1-5.8 0c0-1.7 1.1-3.3 2.9-5.5z" fill="#fde047"/><rect x="18" y="52.5" width="28" height="6" rx="3" fill="#f59e0b"/></svg>
  <strong>RiskLantern</strong>
</header>
<p class="date">${esc(tr('export.saved', { date, tier: plan.tierName, tasks: tp('export.tasks', plan.actions.length, undefined, locale) }))}</p>
<p class="eyebrow">${esc(plan.tierName)}</p>
<h1>${esc(tr('plan.heading'))}</h1>
<p class="tier">${esc(plan.tierSummary)}</p>
${personas}

<ul class="threats">${threats}
</ul>

${worriesHtml}

<h2>${esc(tr('plan.yourPlan'))}</h2>

<div class="scorecard">
  <div class="score locked" id="scorewrap"><span id="earned">0</span> <span>${esc(tr('export.scoreSuffix', { max: 1000 }))}</span></div>
  <p class="lockmsg" id="lockmsg"></p>
  <div class="bar" id="bar" style="display:none"><div id="fill"></div></div>
  <p class="tier"><span id="progress"></span> ${esc(tr('export.progressNote'))}</p>
  <p class="tier" style="font-size:12px">${esc(tr('export.scoreNote', { max: 1000 }))}</p>
  <button class="reset" id="reset">${esc(tr('export.reset'))}</button>
</div>

${milestones}

<footer>${esc(tr('export.footer'))}</footer>

<script>
(function () {
  var THRESHOLD = ${threshold};
  var TEXT = ${scriptJson(TEXT)};
  function fmt(s, vars) { return s.replace(/\\{(\\w+)\\}/g, function (m, k) { return k in vars ? vars[k] : m; }); }
  var ACTIONS = ${scriptJson(plan.actions.map((a) => ({ id: a.id, points: a.points, subs: a.subtasks?.length ?? 0 })))};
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
        if (label) {
          label.textContent = fmt(TEXT.stepsDone, { done: n, total: a.subs });
          if (complete) { label.textContent += ' \\u00b7 ' + TEXT.complete; }
        }
      }
      if (complete) { earned += parseInt(el.getAttribute('data-points'), 10); count++; }
    });
    document.getElementById('progress').textContent = fmt(TEXT.tasksDone, { done: count, total: ACTIONS.length });
    if (count >= THRESHOLD) {
      document.getElementById('scorewrap').classList.remove('locked');
      document.getElementById('lockmsg').style.display = 'none';
      document.getElementById('bar').style.display = '';
      document.getElementById('earned').textContent = earned;
      document.getElementById('fill').style.width = Math.max(earned / 10, 1) + '%';
    } else {
      // Locked again — e.g. after "Uncheck everything". The score must be hidden
      // and zeroed, not left showing the last figure earned.
      document.getElementById('scorewrap').classList.add('locked');
      document.getElementById('bar').style.display = 'none';
      document.getElementById('fill').style.width = '0%';
      document.getElementById('earned').textContent = '0';
      document.getElementById('lockmsg').style.display = '';
      document.getElementById('lockmsg').textContent = fmt(
        THRESHOLD - count === 1 ? TEXT.lockedOne : TEXT.lockedOther,
        { n: THRESHOLD - count }
      );
    }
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

  document.getElementById('reset').addEventListener('click', function () {
    if (!window.confirm(TEXT.confirm)) return;
    done = {};
    save();
    render();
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
): void {
  const html = buildReportHtml(plan, done, Date.now(), locale)
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'risklantern-plan.html'
  document.body.appendChild(a)
  a.click()
  a.remove()
  // Safari starts the download asynchronously; revoking in the same tick can
  // cancel it.
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
