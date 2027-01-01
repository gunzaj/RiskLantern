# RiskLantern 🪔

**See your real risks, not all of them.**

RiskLantern is a free, private web app that guides you through identifying your *personal* threat
model and hands you a scored, time-estimated action plan bucketed into milestones. Tick items
off to climb from 0 to a full 1000-point security score, and export the whole plan as a
standalone HTML checklist you can keep.

It is built for **everyone**: it starts with the everyday basics (passwords,
two-factor, updates, backups) and then branches into bank accounts, brokerage and
retirement, and crypto self-custody — only asking about what you actually hold.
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
   current setup, and past incidents. It answers your worries too — each one you pick is checked
   against where that threat actually ranks for someone in your position, so you are told plainly
   which fears are justified and which are lower than people assume.
2. **Score**: each threat gets a likelihood × impact score for someone in your position.
3. **Plan**: actions bucketed into "do today / this week / later" by how long they actually take
   (under 15 minutes, up to an hour, or longer), each with a time estimate, step-by-step
   instructions, and a point value. The full plan always sums to 1000 points — read that as a
   completion meter rather than a measure of absolute safety, since two people at 1000 have done
   very different amounts of work. Export the plan as a standalone interactive HTML checklist that
   works offline.

## Privacy

No backend. No account. No analytics. No cookies. No third-party requests of any kind —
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

The legacy `netlify.toml` and `vercel.json` remain for other static hosts with the same build
command and publish directory.

---

Educational guidance only, not financial or professional security advice. Recommendations draw on
public guidance from NCSC, CISA, EFF, NIST SP 800-30, and the threat modeling community.
