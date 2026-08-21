# RiskLantern 🪔

**See your real risks — not all of them.**

RiskLantern is a free, private web app that guides you through identifying your *personal* threat
model and hands you a short, prioritized action plan — including an honest list of what you can
safely skip.

## Why

Security advice online is maximalist: roll dice, air-gap everything, buy steel. But security
features aren't universally "best" — they're answers to specific threats. RiskLantern applies the
standard threat-modeling method (Shostack's four questions, EFF's five-question model) to everyday
digital life and crypto self-custody, then matches controls to *your* actual risks, tiered after
industry practice (default / elevated / targeted).

## How it works

1. **Assess** (~3–5 min): adaptive questionnaire — holdings, public exposure, worries, current
   setup, and how much effort you'll honestly spend.
2. **Score**: each threat gets a likelihood × impact score for someone in your position.
3. **Plan**: actions ranked by protection-per-effort, each labeled with the threat it defends
   against — plus a "safe to skip" section to counter security theater.

## Privacy

No backend. No account. No analytics. No cookies. Everything runs client-side; answers persist
only in your browser's `localStorage` and can be erased with one click.

## Tech

- Vite + React 19 + TypeScript + Tailwind CSS v4
- HashRouter (works on any static host with zero config)
- Content lives in typed data modules (`src/content/`) — edit copy without touching logic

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

Educational guidance only — not financial or professional security advice. Recommendations draw on
public guidance from NCSC, CISA, EFF, NIST SP 800-30, and the threat modeling community.
