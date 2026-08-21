# RiskLantern 🪔

**See your real risks, not all of them.**

RiskLantern is a free, private web app that guides you through identifying your *personal* threat
model and hands you a scored, time-estimated action plan bucketed into milestones. Tick items
off to climb from 0 to a full 1000-point security score, and export the whole plan as a
standalone HTML checklist you can keep.

## Why

Security advice online is maximalist: roll dice, air-gap everything, buy steel. But security
features aren't universally "best". They're answers to specific threats. RiskLantern applies the
standard threat-modeling method (Shostack's four questions, EFF's five-question model) to everyday
digital life and crypto self-custody, then matches controls to *your* actual risks, tiered after
industry practice (default / elevated / targeted).

## How it works

1. **Assess** (~3 min): an adaptive questionnaire covering holdings, public exposure, worries,
   current setup, and past incidents.
2. **Score**: each threat gets a likelihood × impact score for someone in your position.
3. **Plan**: actions bucketed into "do today / this week / later", each with a time estimate,
   step-by-step instructions, and a point value. The full plan always sums to 1000 points, so
   your progress is a real security score. Export the plan as a standalone interactive HTML
   checklist that works offline.

## Privacy

No backend. No account. No analytics. No cookies. Everything runs client-side; answers persist
only in your browser's `localStorage` and can be erased with one click.

## Tech

- Vite + React 19 + TypeScript + Tailwind CSS v4
- HashRouter (works on any static host with zero config)
- Content lives in typed data modules (`src/content/`), so you can edit copy without touching logic

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # typecheck + production build → dist/
npm run preview  # serve the production build locally
```

## Deploy

Any static host works. For Netlify or Vercel: import the repo, build command `npm run build`,
publish directory `dist`. No redirects needed (hash routing).

---

Educational guidance only, not financial or professional security advice. Recommendations draw on
public guidance from NCSC, CISA, EFF, NIST SP 800-30, and the threat modeling community.
