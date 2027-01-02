# RiskLantern 🪔

**See your real risks, not all of them.**

RiskLantern is a free, private web app that guides you through identifying your *personal* threat
model and hands you a scored, time-estimated action plan bucketed into milestones. Tick items
off to climb to a full 1000-point security score, and save the whole plan as a standalone HTML
checklist you can keep and load back in later.

It is built for **everyone**: it starts with the everyday basics (passwords,
two-factor, updates, backups) and then branches into bank accounts, brokerage and
retirement, and crypto self-custody, only asking about what you actually hold.
Crypto self-custody is where the depth is greatest, but investors, savers, and
everyday users each get a plan matched to their own risks rather than a short
version of someone else's.

## Why

Security advice online is maximalist: roll dice, air-gap everything, buy steel. But security
features aren't universally "best". They're answers to specific threats. RiskLantern applies the
standard threat-modeling method (Shostack's four questions, EFF's five-question model) to crypto
self-custody and everyday digital life, then matches controls to *your* actual risks, tiered after
industry practice (default / elevated / targeted).

## How it works

1. **Assess** (~3 min): an adaptive questionnaire covering holdings, public exposure, worries,
   current setup, and past incidents. Two follow-ups keep the plan honest: whether an incident
   happened in the last 30 days (only recent ones are emergencies), and where recovery words were
   typed (into the wallet app they belong to is normal; anywhere else is not).
2. **Score**: each threat gets a likelihood × impact score for someone in your position. Habits you
   already have lower the likelihood of the risks they protect against.
3. **Plan**: up to 12 tasks bucketed by how long they really take: "Do today" (up to four tasks of
   15 minutes or less), "This week" (everything else of an hour or less), "Later" (longer than an
   hour, or waiting on a task that is). The plan always sums to 1000 points; read that as a
   completion meter rather than a measure of absolute safety.

### Rules the plan keeps

These are checked across 10,000 generated profiles in `src/lib/plan-properties.test.ts`:

- **Dangerous crypto answers always get their task.** Exposed recovery words are urgent; a digital
  copy or hardware-wallet words typed into a device put a required task in the plan before ranking
  starts (`mandatory` in `src/content/recommendations.ts`).
- **Every top-5 risk has an answer.** Each gets a linked task whenever one fits, and shows one of
  four statuses: Needs work, Partly covered, Covered, No extra step needed.
- **Good habits get credit.** Up to 11 counted protections (`src/lib/protections.ts`) light up to
  40% of the lantern before any task is done. The score stays plan progress only.
- **Honest answers never cost points.** Updating an answer to match a finished task keeps the task
  done and the plan unchanged (`src/lib/update.ts`).

### Beyond the plan

- **Saved file**: a standalone HTML checklist that works offline, and can be loaded back in to
  restore answers, finished tasks, and score. The file is treated as untrusted input
  (`src/lib/restore.ts`).
- **90-day check-up**: at most six questions, ending in a plain diff of what changed in the plan.
- **"What if?" story**: "Your phone is stolen tonight", five moments decided by your own answers.
- **Hacked?**: every incident guide, reachable without a plan.

## Privacy

No backend. No account. No analytics. No cookies. No third-party requests of any kind:
the fonts are self-hosted, so nothing about a visit leaves the browser. Everything runs client-side;
answers persist only in your browser's `localStorage` and can be erased with one click.

## Tech

- Vite + React 19 + TypeScript + Tailwind CSS v4
- HashRouter (works on any static host with zero config)
- Content lives in typed data modules (`src/content/`), so you can edit copy without touching logic
- Available in English, German, Spanish, French, Portuguese (Brazil) and Italian. English is the source
  text in `src/content/` and `src/i18n/locales/en.ts`; each other language is a folder in
  `src/i18n/locales/<code>/` (UI strings plus translated content keyed by id), loaded on demand and
  checked by `npm test` for missing keys, mismatched step counts and dropped tool names. To add a
  language, copy a folder, translate it, and register it in `src/i18n/locales.ts` and `src/i18n/index.ts`.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production build → dist/
npm run preview  # serve the production build locally
```

### Verify a deployment

```bash
npm run build
npm run verify:site -- --local
npm run verify:site -- https://risklantern.pages.dev/
```

The verifier checks all six languages at 360px, 390px, and 1440px, internal links,
security headers, performance, asset budgets, and visual regressions. It needs
Playwright or Playwright Core (local, in `/workspace/risklantern-audit`, or global)
and Chrome or Chromium. Run it before merging and again after deploying. Add a
regression check to `scripts/verify-site.mjs` whenever a site bug is found.

## Deploy

To host the site on Cloudflare Pages at https://risklantern.pages.dev/, connect the repository
with production branch `main`, build command `npm run build`, and build output directory `dist`.
The security and cache headers are in `public/_headers`. Cloudflare Pages provides automatic SPA
fallback, and the app uses hash routing (see `public/_redirects`).

Cloudflare Pages is the only host. After every push to `main`, the `Verify production` workflow
waits for the deploy and runs the site verifier against the live site.

---

Educational guidance only, not financial or professional security advice. Recommendations draw on
public guidance from NCSC, CISA, EFF, NIST SP 800-30, and the threat modeling community.
