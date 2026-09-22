import { Link } from 'react-router-dom'
import { Button, Card, Logo } from '../components/ui'

export default function Landing() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-lg font-extrabold tracking-tight">
            risk<span className="not-italic text-lantern-600">lantern</span>
          </span>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/assessment">
            <Button>Start</Button>
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24">
        {/* Hero */}
        <section className="night-panel mt-2">
          <div className="p-8 text-center sm:p-12">
            <p className="inline-block rounded-full border border-nightline px-3 py-1 font-data text-[11px] font-semibold uppercase tracking-[0.16em] text-lantern-400 opacity-90">
              Free · Private · About 3 minutes
            </p>
            <h1 className="mx-auto mt-5 max-w-[18ch] text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl sm:tracking-[-0.03em]">
              Security advice is loud.
              <span className="block text-lantern-400">Your actual risks are quiet.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#efe9e1]/65">
              Roll dice. Buy steel. Go air-gapped. Or figure out which threats actually apply to
              you first, then do the few things that block them. RiskLantern turns your answers
              into a scored action plan with time estimates, so you always know what to do next.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/assessment" className="w-full sm:w-auto">
                <Button className="w-full bg-lantern-400 px-8 py-3 text-base text-ink hover:bg-lantern-300 sm:w-auto">
                  Light my lantern →
                </Button>
              </Link>
              <a
                href="#how"
                className="text-sm font-medium text-[#efe9e1]/55 transition-colors hover:text-[#efe9e1]"
              >
                How it works ↓
              </a>
            </div>
            <p className="mt-6 font-data text-xs text-[#efe9e1]/40">
              No account, no tracking, no cookies. Your answers never leave your browser.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-8">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Tell the lantern about you',
                text: "A dozen friendly questions: what you hold, what worries you, how much effort you're honestly willing to spend.",
              },
              {
                step: '2',
                title: 'See your real risk picture',
                text: 'Your threats ranked by how likely they are for someone like you, not by how scary they sound on Twitter.',
              },
              {
                step: '3',
                title: "Get a plan you'll finish",
                text: 'Actions bucketed into milestones, each with a time estimate and a point value. Tick them off and watch your security score climb toward 1000.',
              },
            ].map((s) => (
              <Card key={s.step} className="p-6">
                <div className="mb-2 font-data text-[11px] font-semibold uppercase tracking-[0.16em] text-lantern-600">
                  Step {s.step}
                </div>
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
              Why "what are my threats?" comes before "what should I buy?"
            </h2>
            <p className="mt-4 leading-relaxed text-stone-500">
              Security features aren't universally "best". They're answers to specific threats.
              Every time a wallet bug or a hack makes headlines, thousands of people rush to roll
              dice and air-gap everything, while the attacks actually draining wallets are
              phishing, fake support agents, and lost backups.
            </p>
            <p className="mt-3 leading-relaxed text-stone-500">
              Professionals use the same playbook: name what you're protecting, who would want
              it, how likely an attack is, and what you'll accept. Then pick controls that match.
              That's exactly what this tool does with you.
            </p>
            <p className="mt-3 leading-relaxed text-stone-500">
              It is built mainly for people who hold their own crypto keys, so that is where the
              depth is. If you hold none, you will still get a short and genuinely useful plan —
              just not a deep one.
            </p>
          </div>
          <div className="rounded-2xl bg-paper p-6 ring-1 ring-stone-200/60">
            <blockquote className="text-sm italic leading-relaxed text-stone-600">
              "If a control is painful and the attack it stops is rarer than the mistakes the
              control introduces, it is the wrong control."
            </blockquote>
            <p className="mt-3 text-xs font-medium text-stone-400">
              — The threat modeling golden rule (after Shostack, OWASP & EFF)
            </p>
          </div>
        </section>

        {/* Privacy */}
        <section className="mt-16 text-center">
          <div className="mx-auto max-w-xl rounded-2xl border border-sage-100 bg-sage-50 p-6">
            <p className="font-semibold text-sage-700">Your answers are nobody's business</p>
            <p className="mt-2 text-sm leading-relaxed text-sage-700/80">
              RiskLantern has no server, no account, and no analytics. Everything runs in your
              browser and stays there. Close the tab and it's between you and your lantern.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200/70 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6 text-center text-xs text-stone-400">
          <div className="flex items-center gap-1.5">
            <Logo className="h-4 w-4" />
            <span className="font-display font-extrabold text-stone-500">risklantern</span>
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
