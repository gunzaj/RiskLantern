# RiskLantern 🪔

**See your real risks, not all of them.**

RiskLantern is a free, private web app that guides you through identifying your *personal* threat
model and hands you a scored, time-estimated action plan bucketed into milestones. Tick items
off to climb from 0 to a full 1000-point security score, and export the whole plan as a
standalone HTML checklist you can keep.

It is built mainly for **crypto self-custody**: someone who holds their own keys and is deciding how
much protection is actually worth their time. Most of the depth is there — of the ten threats it scores,
six are specific to holding crypto, and most of the 24 recommendations assume you have keys. The everyday
digital-hygiene material (passwords, two-factor, updates, device locks) is a real and useful part of it, but
it is the foundation of the plan rather than the point of it. If you hold no crypto, expect a short, good plan
rather than a deep one.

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
