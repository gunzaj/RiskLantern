import { Link } from 'react-router-dom'
import { Button, Card, Logo } from '../components/ui'

export default function Landing() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <Logo />
          <span className="text-lg font-bold tracking-tight">RiskLantern</span>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/coldcard" className="text-stone-500 hover:text-stone-800">
            The dice-rolling lesson
          </Link>
          <Link to="/assessment">
            <Button>Start</Button>
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24">
        {/* Hero */}
        <section className="pt-14 pb-16 text-center sm:pt-20">
          <p className="mb-4 inline-block rounded-full bg-lantern-100 px-3 py-1 text-xs font-semibold text-lantern-700">
            Free · Private · About 3 minutes
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            Security advice is loud.
            <span className="block text-lantern-600">Your actual risks are quiet.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-500">
            Roll dice. Buy steel. Go air-gapped. Or… figure out which threats actually apply to
            you first, and do the few things that block them. RiskLantern walks you through it —
            and just as importantly, tells you what to skip.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/assessment" className="w-full sm:w-auto">
              <Button className="w-full px-8 py-3 text-base">Light my lantern →</Button>
            </Link>
            <a href="#how" className="text-sm font-medium text-stone-500 hover:text-stone-800">
              How it works ↓
            </a>
          </div>
          <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-stone-400">
            🔒 No account, no tracking, no cookies. Your answers never leave your browser.
          </p>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-8">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Tell the lantern about you',
                text: 'A dozen friendly questions: what you hold, what worries you, how much effort you’re honestly willing to spend.',
                emoji: '🪔',
              },
              {
                step: '2',
                title: 'See your real risk picture',
                text: 'Your threats ranked by how likely they are for someone like you — not by how scary they sound on Twitter.',
                emoji: '📊',
              },
              {
                step: '3',
                title: 'Get a plan you’ll finish',
                text: 'A short, prioritized list ordered by protection-per-effort — plus an honest list of things you can safely ignore.',
                emoji: '✅',
              },
            ].map((s) => (
              <Card key={s.step} className="p-6">
                <div className="mb-3 text-3xl">{s.emoji}</div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">{s.text}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Why threat model first */}
        <section className="mt-20 grid items-center gap-10 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200/80 sm:p-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Why “what are my threats?” comes before “what should I buy?”
            </h2>
            <p className="mt-4 leading-relaxed text-stone-500">
              Security features aren’t universally “best” — they’re answers to specific threats.
              When a wallet bug made headlines in 2026, thousands of people rushed to roll dice
              and air-gap everything… while the attacks actually draining wallets were phishing,
              fake support agents, and lost backups.
            </p>
            <p className="mt-3 leading-relaxed text-stone-500">
              Professionals use the same playbook: name what you’re protecting, who would want
              it, how likely an attack is, and what you’ll accept. Then pick controls that match.
              That’s exactly what this tool does with you.
            </p>
            <Link
              to="/coldcard"
              className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-lantern-600 hover:text-lantern-700"
            >
              Read the Coldcard story — a perfect case of the wrong lesson →
            </Link>
          </div>
          <div className="rounded-2xl bg-paper p-6 ring-1 ring-stone-200/60">
            <blockquote className="text-sm italic leading-relaxed text-stone-600">
              “If a control is painful and the attack it stops is rarer than the mistakes the
              control introduces, it is the wrong control.”
            </blockquote>
            <p className="mt-3 text-xs font-medium text-stone-400">
              — The threat modeling golden rule (after Shostack, OWASP & EFF)
            </p>
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-16 text-center">
          <div className="mx-auto max-w-xl rounded-2xl border border-sage-100 bg-sage-50 p-6">
            <p className="font-semibold text-sage-700">🔒 Your answers are nobody’s business</p>
            <p className="mt-2 text-sm leading-relaxed text-sage-700/80">
              RiskLantern has no server, no account, and no analytics. Everything runs in your
              browser and stays there. Close the tab and it’s between you and your lantern.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200/70 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6 text-center text-xs text-stone-400">
          <div className="flex items-center gap-1.5">
            <Logo className="h-4 w-4" />
            <span className="font-semibold text-stone-500">RiskLantern</span>
          </div>
          <p className="max-w-md">
            Educational guidance, not financial or professional security advice. Recommendations
            reflect public guidance from NCSC, CISA, EFF, NIST and industry threat-modeling
            practice.
          </p>
        </div>
      </footer>
    </div>
  )
}
