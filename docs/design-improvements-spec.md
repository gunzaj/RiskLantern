# RiskLantern design improvements: implementation spec

- **Status:** draft for review. Three product decisions are assumed (see [Decisions](#decisions-assumed-confirm-before-pr-2)).
- **Sources:**
  - Design review (41 items, numbered): https://claude.ai/artifact/7KQR86u4LPndJfYx7Z9U25
  - Mock-ups (page "All 41 fixes applied"): https://claude.ai/artifact/J584eeiWKdR87S6o3Ep8Uw
- **Item IDs:** `#1`–`#41` match the review page, so every requirement traces back to its evidence and source repo.
- **Line references:** `main` as of 6 Dec 2026. Re-check them before editing.

---

## Problem

Someone opens RiskLantern to find out which security risks are real for them and what to do first. Today parts of that flow fail them:

- **Keyboard and screen-reader users lose their place.**
  - Ticking a task drops focus to the page body.
  - The first Tab on the plan lands on a hidden button.
  - The Answers page needs 70+ Tab presses.
- **Some people can't read parts of it.**
  - Amber text is 3.1:1 in light mode and 2.9:1 on the dark card in dark mode.
  - Labels are 10px.
  - Text does NOT grow when people raise the browser font size.
- **The score is told four ways:** tasks done, five unlock dots, points out of 1000 and lantern stages. The note that it measures plan completion, NOT safety, only appears in the exported file.
- **The plan is hard to scan.** 12 identical cards, each with an icon tile, 3–4 chips and the same link. On a phone, 4 tasks fill the screen.
- **Motion gets in the way.**
  - The task sheet overshoots the screen edge by 34px.
  - Ticking two tasks quickly cuts the first exit short and the list jumps.
  - Celebrations replay on every visit.
- **Mistakes can't be undone.**
  - Ticking a task has no undo at the point of action.
  - The Answers page throws away edits on Cancel or Back.
  - Erase is final.
- **The one urgent case is hard to reach.** "Hacked or scammed?" sits in the last fold, after ~13 questions.

Usability heuristics score today: **27 / 40**.

## Goals

- **Anyone can finish the whole flow by keyboard only**, with visible focus and no lost position. Covers landing, assessment, plan, ticking a task, the task sheet, save and erase.
- **All text meets WCAG AA in light and dark**, nothing is under 12px, and text grows with the browser font-size setting.
- **The plan has one score story** that a first-time user can explain back: what the number is, and that it is NOT a safety rating.
- **Every destructive or state-changing action can be undone or is clearly named:** tick, erase, discard edits.
- **Motion only answers user actions.** No bounce, no replays on load, one signature moment: the lantern lights when the spark lands.

## Solution overview

Four phases, each one pull request, ordered by user harm:

| Phase | What | Review items | Why this order |
|---|---|---|---|
| **PR 1 · Fix what's broken** | Accessibility, contrast, undo, crisis link, i18n wrapping | #1–#13 | Broken today for real users. Small, safe, no product decisions needed. |
| **PR 2 · Clearer plan** | One score story, plan as lists, honest copy, desktop side panel | #14–#23 | Needs the score decision. Biggest UX change. |
| **PR 3 · Visual system** | Type scale in rem, tokens, icons, template-habit cleanup, landing | #34–#41 | Shares files with PR 2. Can merge into PR 2 if easier. |
| **PR 4 · Motion** | Task exit, sheet, lantern timing, easing, loops | #24–#33 | Judged on a real phone. Depends on the PR 2 markup. |

No dates. Each PR ships when its acceptance criteria and the [QA checklist](#qa-checklist-every-pr) pass.

## Decisions (assumed, confirm before PR 2)

| Decision | Assumed | Alternative | Affects |
|---|---|---|---|
| Score reveal | Show score and progress from the first finished task. Remove `SCORE_UNLOCK_AFTER` (`src/lib/progress.ts:69`). | Keep the 5-task lock, so the score card says "Score unlocks after N more tasks". | #14, #16, rail, export |
| Fonts | Drop JetBrains Mono. Inter for body, Bricolage Grotesque for headings, `tabular-nums` on every number. Keep Inter. | Keep mono for numbers only. | #34, #35, `@fontsource/jetbrains-mono` dependency |
| Task sheet | Fix the hand-built sheet in place. Show it as a side panel at ≥1024px. | Adopt a headless drawer library. | #23, #25 |

## Scope

**In scope:** all 41 review items across landing, assessment, plan, task sheet, answers, celebration, build screen, exported HTML file and print.

**NOT in scope:**
- **New features or content.** No new questions, threats or recommendations. Copy changes are limited to labels, names and explanations listed below.
- **Changing fonts beyond dropping mono.** Replacing Inter means retesting 6 languages for little user value.
- **Analytics of any kind.** The privacy promise stays, so success is measured by audits, NOT usage data (see [Success metrics](#success-metrics)).
- **New dependencies.** The only exception is an icon set if we pick one (open question). No drawer or animation library.
- **Re-theming the brand.** The lantern, amber and warm paper stay; the reviews flag cream backgrounds as a default, but here they ARE the product idea.

---

## Foundations (land in PR 1, extend in PR 3)

Shared values that several items depend on. Put them in `src/index.css` `@theme` and mirror them in the export CSS (`src/lib/export.ts`).

### Colour tokens (new or changed)

| Token | Light | Dark | Use | Min contrast |
|---|---|---|---|---|
| `--color-accent-text` | `#8a5a0c` | `#ffc954` | Amber text: links, points, wordmark | ≥4.5:1 on paper and surface |
| `--color-on-night-accent` | `#ffc954` | `#ffc954` | Amber text on the dark score card, both themes | ≥4.5:1 on night |
| `--color-night` | `#16120e` | `#262019` + 1px `#4a3a1c` border | Score card. In dark it must stand out from the page `#14120f`. | Visible edge |
| `--color-harm` / `--color-harm-bg` | `#9a3412` / `#fbe6e0` | `#f0a58f` / `#3a1f17` | "Serious harm", crisis link | ≥4.5:1 |
| `--color-likely` / `--color-likely-bg` | `#7a4f0a` / `#fff1d6` | `#ffd88a` / `#33270f` | "Very likely" | ≥4.5:1 |

- **No hard-coded hex in TSX** (28 today in `ui.tsx`, `Lantern.tsx`, `RiskDial.tsx`, `BuildScreen.tsx`, `Landing.tsx`). SVG fills use tokens via `currentColor` or CSS variables.

### Type scale (rem, ratio ~1.25)

| Role | Size | Weight | Font |
|---|---|---|---|
| Caption / tag | 0.75rem (12px) | 600 | Inter |
| Meta | 0.875rem (14px) | 400–500 | Inter |
| Body | 1rem (16px) | 400 | Inter |
| H3 (bucket heading) | 1.25rem | 700 | Bricolage |
| H2 (section) | 1.5625rem | 800 | Bricolage |
| H1 (page) | 1.9375rem | 800 | Bricolage |
| Score number | 2.4375rem | 800 | Bricolage, `tabular-nums` |
| Landing display | clamp(2.5rem, 5vw, 3.5rem) | 800 | Bricolage |

- Replace all `text-[Npx]` classes (49 in TSX) and `font-size: Npx` rules (34 in CSS) with these roles.
- Headings get `text-wrap: balance`; paragraphs get `text-wrap: pretty`.

### Shape and depth

- **Radii:** 8px (controls, chips, tags), 14px (lists, cards), 20px (panels, score card); pills stay `999px`. Replaces 15 different values.
- **Depth:** borders for everything on the page; shadow ONLY on floating layers (sheet or panel, toast, celebration). No border plus wide shadow on the same element.

### Motion tokens (PR 4)

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | All UI transitions |
| `--ease-sheet` | `cubic-bezier(0.32, 0.72, 0, 1)` | Sheet or panel in and out |
| `--dur-fast` / `--dur-base` / `--dur-sheet` | 150ms / 220ms / 500ms | Press, fades, sheet |

- `--spring` and every bounce curve are removed (11 today).

---

## Requirements

Priority: **P0** = must ship in its PR · **P1** = should ship in its PR, can follow · **P2** = nice to have.

### PR 1 · Fix what's broken (#1–#13)

**#1 · Keep focus after ticking a task, with undo at the point of action · P0**
- Problem: ticking a task unmounts the card and focus drops to `<body>`. Undo means finding the Done pile and opening the sheet.
- ACs:
  - [ ] After ticking with Space, focus moves to the next open task's checkbox. If there is none, it moves to the bucket heading.
  - [ ] A status toast says "<task> is done. +N points." with an **Undo** button that has focus-reachable order and stays ≥6s.
  - [ ] Undo restores the task to its place and the points; the toast announces via `role="status"`.
- Files: `src/pages/Plan.tsx:230-236, 563`, `src/lib/motion.ts:78`

**#2 · No invisible tab stops · P0**
- ACs:
  - [ ] The unlock banner renders only while visible.
  - [ ] The progress rail has `inert` while off-screen.
  - [ ] The first Tab on `#/plan` lands on a visible control.
- Files: `src/components/ProgressRail.tsx:44-49, 100-121`

**#3 · Contrast in both themes · P0**
- ACs:
  - [ ] All amber text uses `--color-accent-text` or `--color-on-night-accent`.
  - [ ] `npx impeccable detect` reports 0 `low-contrast` findings on `#/`, `#/assessment`, `#/sample` in light AND dark.
  - [ ] The dark-mode score card has a visible edge against the page.
- Files: `src/index.css:48-97`, `src/styles/plan.css:26`, `src/styles/dial.css:7-8`

**#4 · No text under 12px; risk ratings in words · P0**
- ACs:
  - [ ] The LIKELY/HARM squares become chips: "Very likely" / "Likely" / "Possible" and "Serious harm" / "Some harm" / "Minor harm". Map them to the existing 3-step scale; labels go in all 6 locales.
  - [ ] The detector reports 0 `undersized-ui-text` findings.
- Files: `src/pages/Plan.tsx` risk rows, `ProgressRail.tsx`

**#5 · Answers page never loses edits silently · P0**
- ACs:
  - [ ] With 0 changes, "Cancel" and "Back to my plan" behave as today.
  - [ ] With ≥1 change, Cancel is labelled "Discard changes". Back keeps the edits as a draft, restored on return, using the same mechanism as the assessment draft (`storage.ts:121`).
- Files: `src/pages/Answers.tsx:86, 192`

**#6 · "Hacked or scammed right now?" reachable from anywhere · P0**
- ACs:
  - [ ] There is a header link on landing, assessment and plan, labelled "Hacked or scammed right now?" ("Hacked?" under 480px).
  - [ ] It opens the existing 4 steps directly without needing a plan. Reuse the content at `Plan.tsx:647-658`.
  - [ ] The plan still shows the section at the end.
- Open question: route (`#/help`) or dialog? Recommend a route, so it can be linked and bookmarked.

**#7 · Erase: hold, tap or undo · P1**
- ACs:
  - [ ] A plain click or tap with no hold opens a confirm dialog ("Erase everything from this browser?"). This covers Voice Control, Switch Control and VoiceOver double-tap.
  - [ ] After erasing, a toast offers **Undo** for 10s. The snapshot is kept in memory only, never written to storage.
  - [ ] The button keeps the same width through its three labels in every language; stack them in one grid cell, as `dial.css:111-125` already does.
  - [ ] In the exported file, `window.confirm` (`export.ts:412`) is replaced by an in-page Undo.
- Files: `src/components/HoldToErase.tsx`, `src/pages/Plan.tsx:681`, `src/lib/export.ts:412`

**#8 · No wrapping buttons in German and French · P1**
- ACs:
  - [ ] At 390px in `de` and `fr`, no button label wraps. Check "Überspringen", "Antworten bearbeiten" and the Answers save bar (≤72px tall).
  - [ ] In German at 1280px, side-rail items don't wrap past 3 lines.
- Files: `src/pages/Assessment.tsx:394-411`, `src/pages/Plan.tsx:331-338`

**#9 · Complete reduced-motion and reduced-transparency support · P1**
- ACs:
  - [ ] Under `prefers-reduced-motion`, there is no smooth scroll (CSS or JS) and no `animation-delay`; fades stay.
  - [ ] Under `prefers-reduced-transparency`, blurs become solid surfaces.
- Files: `src/index.css:79, 274-281`, `Plan.tsx:253`, `Answers.tsx:179`, `sheet.css:36`, `answers.css:93`, `assessment.css:265`, `celebrate.css:10`

**#10 · Heading order · P1**
- ACs:
  - [ ] The plan has one H1, "Your security plan", above everything.
  - [ ] The stage name is NOT a heading.
  - [ ] Each section is an H2 and each bucket an H3.

**#11 · Touch targets and the Done toggle · P1**
- ACs:
  - [ ] Every interactive control is ≥44×44px; a pseudo-element hit area is fine for the 22px checkbox.
  - [ ] "Mark done" becomes a toggle with `aria-pressed` and a stable "Done" label. It no longer flips between "Mark done" and "✓ Done · undo".
- Files: `src/components/TaskSheet.tsx:170-190`, Assessment "More examples"

**#12 · Browser Back and real links · P1**
- ACs:
  - [ ] The assessment step is in the URL. Back goes to the previous question; refresh keeps the step.
  - [ ] The open task is in the URL (e.g. `#/plan?task=<id>`). Back closes the sheet; a shared link opens the task.
  - [ ] Navigation uses `<Link>`, NOT `<button onClick={navigate}>`: "Edit answers", "Start your own", "Tweak answers", and back on Answers.
- Files: `Assessment.tsx:93, 189`, `Plan.tsx:223, 332, 670`, `Answers.tsx:86`

**#13 · One Tab stop per question · P2**
- ACs:
  - [ ] Each radio and checkbox group uses a roving tabindex; arrow keys move within it, as they do today.
  - [ ] Reaching Save on the Answers page takes ≤ (number of questions + 5) Tab presses.
- Files: `src/pages/Answers.tsx:127`, `src/pages/Assessment.tsx:320`

### PR 2 · Clearer plan (#14–#23)

**#14 · One score story · P0** (depends on the score decision)
- Problem: four measures compete, and the caveat is hidden in the export.
- ACs:
  - [ ] The score card shows: the number (`182`), "of 1000 points", a determinate bar, "N of 12 tasks done", and the line "The score shows how much of your plan is done, not how safe you are."
  - [ ] The bar has `role="meter"` with `aria-valuemin/max/now` and `aria-valuetext` ("182 of 1000 points").
  - [ ] The lantern stage is shown by the lantern image only; stage names are NOT used as headings or the main readout.
  - [ ] The five unlock dots are removed.
  - [ ] One noun everywhere: "points" for the number, "score" for the card. "Pts" becomes "points" in full text and a bare number in task rows.
- Files: `Plan.tsx:384-405`, `ProgressRail.tsx:96-98`, `src/lib/progress.ts:69`, `en.ts:250, 308`

**#15 · Plan as lists, NOT a card grid · P0**
- ACs:
  - [ ] Each bucket (Do today / This week / Later) is a heading, a short descriptor ("Under 15 minutes each") and "N of M done", followed by one list.
  - [ ] A row is: checkbox, title, optional tag, time and points (right-aligned, tabular). The whole title opens the task.
  - [ ] The repeated "Steps, tools and help →" link, the icon tile and the step-count chip are removed from rows; the step count lives in the task detail.
  - [ ] Done tasks move to one "Done (N)" disclosure at the end of the plan.
  - [ ] On a phone, a row is never taller than two title lines plus padding.
- Mock-up: canvas → "Plan · desktop, light" and "Plan · phone, dark"

**#16 · Export never shows a fake zero · P0**
- ACs:
  - [ ] The exported score mirrors the app, using the same logic as #14.
  - [ ] If the lock is kept, it shows "Locked: N more tasks" instead of `0`.
- Files: `src/lib/export.ts:304-308`

**#17 · One name per action · P1**
- ACs:
  - [ ] "PDF" → "Print…" (the ellipsis is there because it opens a dialog).
  - [ ] "Edit answers" everywhere ("Tweak answers" goes away).
  - [ ] "Save plan as file" everywhere.
  - [ ] One erase label: "Erase everything".
  - [ ] "Back to safety" → "Back to home".
  - [ ] Quotes are consistent (curly) across `en.ts`.
- All 6 locales are updated, and `npm test` locale checks pass.

**#18 · Say what is shared when it's shared · P1**
- ACs:
  - [ ] Under "Save plan as file": "The file holds your answers. Keep it somewhere private."
  - [ ] Under "Copy a prompt for your AI assistant": "It contains none of your answers." This is verified true today in `src/lib/prompt.ts`; add a test that keeps it true.

**#19 · Disclosure controls · P1**
- ACs:
  - [ ] All 8 `<details>` use a chevron (right when closed, down when open), NOT ↓/↑.
  - [ ] Labels describe their content ("Your two worries, checked", not "What about your worries?").

**#20 · Tag meanings visible without hover · P1**
- ACs:
  - [ ] "Foundation" and "Easiest win" are buttons that show their one-line meaning on tap or focus.
  - [ ] The task detail shows the meaning inline. `title` tooltips are removed.
- Files: `Plan.tsx:119-121`

**#21 · Honest build screen · P2**
- ACs:
  - [ ] It runs ≤3s.
  - [ ] There is no fake progress bar; the steps reflect real stages, or the bar is removed.
  - [ ] Skip stays visible the whole time.
  - [ ] The skips line reads "N pieces of common advice you don't need".
- Files: `src/components/BuildScreen.tsx:23-117`

**#22 · Finished bucket says where its tasks went · P2**
- ACs:
  - [ ] When a bucket is complete, it shows "Do today: all 4 done. They are in Done at the bottom of your plan." with a link to the Done section.

**#23 · Task detail as a side panel on desktop · P1**
- ACs:
  - [ ] At ≥1024px, the task detail opens as a non-modal right-hand panel (≈460px). The plan list stays usable; the open task is highlighted in the list.
  - [ ] Below 1024px, it stays a bottom sheet with `padding-bottom: env(safe-area-inset-bottom)`.
  - [ ] Esc closes it, and focus returns to the row (as today).
- Files: `src/components/TaskSheet.tsx`, `src/styles/sheet.css:44-63`

### PR 3 · Visual system (#34–#41)

**#34 · Type scale in rem · P0**
- ACs:
  - [ ] Only the roles in [Type scale](#type-scale-rem-ratio-125) are used.
  - [ ] With the browser default font size set to 20px, every text element grows and the hierarchy holds.
  - [ ] Body text is 16px at default settings.

**#35 · Drop template habits · P1**
- ACs:
  - [ ] No all-caps or tracked eyebrow labels (10 places).
  - [ ] No monospace font anywhere; remove `@fontsource/jetbrains-mono` if the decision holds.
  - [ ] No "→" appended to link or button text (8 strings).
  - [ ] No "A · B · C" strings built in copy (12 strings); separate values with layout instead.

**#36 · One icon set, no emoji · P1**
- ACs:
  - [ ] Every emoji used as an icon (risks, tasks, assessment options) is replaced by one stroke icon set, at one stroke width and 20px default size.
  - [ ] Decorative icons have `aria-hidden="true"`.
- Open question: inline SVGs we own, or a package such as Lucide? Recommend inline SVGs: no dependency, and ~25 icons.

**#37 · Tokens, radii, depth · P1**
- ACs:
  - [ ] Matches [Foundations](#foundations-land-in-pr-1-extend-in-pr-3).
  - [ ] There are 0 hex literals in TSX.
  - [ ] Only the radius and depth values listed in Foundations are used.

**#38 · Landing first screen shows the product · P1**
- ACs:
  - [ ] Two columns at ≥900px: headline, text, primary button and sample link on one side; an untilted plan preview built from the real list styling on the other. They stack below 900px.
  - [ ] Privacy is said once above the fold, in one line.
  - [ ] The eyebrow, the scroll cue and the duplicate privacy line are gone.

**#39 · Line breaks · P2** — balance and pretty, as in Foundations. 0 `straggler` advisories from the detector.

**#40 · Print · P2**
- ACs:
  - [ ] A bucket heading never ends a page (`break-after: avoid`).
  - [ ] Chevrons and buttons are hidden in print.
  - [ ] Score and tasks print in the light theme.

**#41 · Wide-screen lantern not clipped · P2** — the hanging lantern is fully visible at 1140–1180px widths.

### PR 4 · Motion (#24–#33)

**#24 · Task exit · P0**
- ACs:
  - [ ] After ticking, the tick draws (180ms), the row fades (200ms), then the list closes up (200ms, `transform`-based where possible).
  - [ ] Ticking several tasks quickly lets each exit finish; no card disappears mid-animation.
  - [ ] There is no layout jump under the pointer.
- Files: `Plan.tsx:37, 222, 235`, `plan.css:298-324`

**#25 · Sheet and panel · P0**
- ACs:
  - [ ] It opens with `--ease-sheet` at 500ms and NO overshoot past the screen edge.
  - [ ] Its content is visible when the sheet arrives, with no second stagger.
  - [ ] Drag writes `transform` directly, with no React state per move. The backdrop follows drag progress; a second finger does NOT reset the drag.
- Files: `sheet.css:12-63`, `TaskSheet.tsx:106-171`, `TaskDetail.tsx:83, 133, 247, 302`

**#26 · Lantern lights when the spark lands · P0**
- ACs:
  - [ ] `--lit` updates in the spark's finish callback.
  - [ ] The spark takes ~400ms.
  - [ ] There is one burst only.
- Files: `Plan.tsx:99-101, 272-279`, `Lantern.tsx:55`, `useLanternEffects.ts:242-253`

**#27 · No bounce · P0**
- ACs:
  - [ ] There are 0 `bounce-easing` advisories from the detector.
  - [ ] Nothing animates from `scale(0)`.
  - [ ] Keyboard moves of the risk dial don't animate.

**#28 · Hover and press · P1**
- ACs:
  - [ ] Hover styles sit behind `@media (hover: hover)`.
  - [ ] Checkbox and buttons scale to 0.97 on `:active` (150ms).

**#29 · Nothing replays on load; no endless loops · P1**
- ACs:
  - [ ] Pip-pop, done-row drop, stage swap and rail flare fire only on the action, never on mount.
  - [ ] Sway, halo breathe, night-panel breathe and scroll-cue bounce are removed. The flame flicker stays.

**#30 · Celebration · P1**
- ACs:
  - [ ] The count-up is visible from its first frame.
  - [ ] The sequence finishes by ~1.2s.
  - [ ] The buttons are usable immediately.
- Files: `Celebration.tsx:29-43`, `celebrate.css:183-210`

**#31 · Performance · P1**
- ACs:
  - [ ] `--lit` is NOT written to `<html>` per scroll frame; it is scoped to the elements that use it.
  - [ ] Animated blur is ≤20px.
  - [ ] There is no `transition: all`.
- Files: `Landing.tsx:41`, `landing.css`, `BuildScreen.tsx`, `motion.css:35`

**#32 · Landing without scroll-reveal · P1**
- ACs:
  - [ ] The "how it works" content is visible without JS or scrolling; there is no blank band in screenshots or print.

**#33 · Subtask check draws · P2**
- ACs:
  - [ ] The subtask check draws in 150–200ms with `--ease-out`.
  - [ ] Unused `.task-just-done`, `.check-path` and `.spark` CSS is deleted.

---

## QA checklist (every PR)

- [ ] `npm test`, `npm run typecheck`, `npm run lint` and `npm run build` pass. Locale tests catch missing keys in the 5 translations.
- [ ] `npx impeccable detect http://localhost:5173/#/sample` (and `#/`, `#/assessment`) shows no new findings in light or dark.
- [ ] Keyboard only: landing → assessment → plan → tick a task → undo → open the task → close → save → erase → undo.
- [ ] Reduced motion on; reduced transparency on.
- [ ] Light and dark at 390px and 1280px.
- [ ] German and French at 390px.
- [ ] Browser font size at 20px.
- [ ] Print preview of the plan.
- [ ] The exported HTML file matches the app (score, labels, undo).
- [ ] Before and after screenshots in the PR.

## Success metrics

There are no analytics by design, so success is measured with audits before and after.

| Metric | Today | Target |
|---|---|---|
| Impeccable detector findings (light + dark, 3 routes) | 16 + dark-mode contrast | 0 |
| Keyboard-only flow completed without losing focus | No (focus lost on tick, hidden tab stop) | Yes |
| Tab presses to reach Save on Answers | 70+ | ≤ questions + 5 |
| Usability heuristics score (Impeccable critique) | 27 / 40 | ≥34 / 40 |
| Plan page height, sample plan, 1280px | ~3000px | ≤2200px |
| Distinct text sizes / radii / hex literals in TSX | ~10 / 15 / 28 | 7 / 3 + pill / 0 |
| Sheet overshoot past screen edge | 34px | 0px |
| 5-second test: "What does the score mean?", 5 people, no context | not run | ≥4 of 5 say "how much of my plan is done" |

## Dependencies and risks

- **Translations:** every copy change (#4, #6, #14, #17, #18, #20, #22) needs 5 more languages, and the locale tests block merges without them.
- **Export parity:** `src/lib/export.ts` has its own CSS (~40 colour and font rules) and its own score logic. Every token or score change must land there too.
- **Tests that will change:** `HoldToErase.test.tsx`, `TaskSheet.test.tsx`, `Answers.test.tsx`, `Assessment.test.tsx` and `progress` tests (score lock).
- **Storage:** URL state for the step and task (#12) must NOT put answers in the URL; IDs only.
- **Shared files:** PR 2, PR 3 and PR 4 touch the same plan files. Merge in order, or combine PR 2 and PR 3.

## Open questions

- **[Product, blocking PR 2]** Do we keep the 5-task score lock? What problem does it solve for the user today, and is that worth the extra measure people have to understand?
- **[Product]** Should "Hacked or scammed?" be its own route (`#/help`) people can bookmark and share, or a dialog?
- **[Product]** Who reviews the new copy in German, Spanish, French, Portuguese and Italian? Is machine translation plus one native check good enough?
- **[Engineering]** Inline SVG icons or an icon package? Is ~25 inline icons a maintenance problem we care about?
- **[Engineering]** Is fixing the hand-built sheet enough for smooth drag on low-end Android, or do we time-box it and revisit a drawer library if it still drops frames?
- **[Design]** Do the risk chip words ("Very likely / Likely / Possible", "Serious / Some / Minor harm") match how the engine's 3-step scale is meant to read?
