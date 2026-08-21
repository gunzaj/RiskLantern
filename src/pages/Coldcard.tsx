import { Link } from 'react-router-dom'
import { Button, Card, Logo } from '../components/ui'

export default function Coldcard() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2">
          <Logo className="h-7 w-7" />
          <span className="font-bold tracking-tight">RiskLantern</span>
        </Link>
        <Link to="/assessment">
          <Button>Start the assessment</Button>
        </Link>
      </header>

      <main className="mx-auto max-w-2xl px-6 pb-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-lantern-600">
          Case study
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
          The dice-rolling lesson
        </h1>
        <p className="mt-2 text-stone-400">How one wallet bug taught everyone the wrong conclusion</p>

        <Card className="mt-8 p-6 sm:p-8">
          <div className="space-y-4 leading-relaxed text-stone-600">
            <p>
              In July 2026, researchers disclosed a serious flaw in Coldcard hardware wallets: a
              single-line coding mistake had quietly made some devices generate wallet seeds with
              a weak software random generator instead of the secure hardware one. Seeds created
              on affected firmware were, in practice, predictable — and attackers brute-forced
              them. Reported losses escalated across waves to estimates around $100M+.
            </p>
            <p>
              It was a real, well-found bug. And the internet’s response was to recommend that
              <em> everyone on Earth</em> roll physical dice and air-gap everything.
            </p>
            <p>
              That’s the wrong lesson — and it’s a perfect example of why threat modeling comes
              before tools.
            </p>
          </div>
        </Card>

        <section className="mt-10">
          <h2 className="text-xl font-bold tracking-tight">What actually protected people</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Card className="border-sage-100 bg-sage-50/60 p-5">
              <h3 className="font-semibold text-sage-700">✅ Would have helped</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-sage-700/90">
                <li>• A BIP-39 passphrase (hidden wallet)</li>
                <li>• User-supplied dice entropy at creation</li>
                <li>• Multisig mixing in keys from other vendors</li>
                <li>• Moving funds after responsible disclosure</li>
              </ul>
            </Card>
            <Card className="p-5">
              <h3 className="font-semibold text-stone-600">❌ Would NOT have helped</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone-500">
                <li>• Air-gapped signing (the RNG is <em>on</em> the device)</li>
                <li>• Steel backup plates</li>
                <li>• Tor, VPNs, “more expensive” setups</li>
                <li>• Any defense against phishing — still the #1 killer</li>
              </ul>
            </Card>
          </div>
        </section>

        <section className="mt-10 space-y-4 leading-relaxed text-stone-600">
          <h2 className="text-xl font-bold tracking-tight">The right conclusions</h2>
          <Card className="p-6">
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="text-lg">1</span>
                <p>
                  <strong>The threat was real but rare.</strong> Vendor RNG failure is a
                  low-frequency, high-impact event. Rational for some large holders to hedge;
                  not the thing most people get hit by. Phishing, impersonation scams, and lost
                  backups dwarf it every single year.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-lg">2</span>
                <p>
                  <strong>Structure beat ritual.</strong> The setups that survived weren’t the
                  most ascetic — they were the most redundant. A 2-of-3 multisig with keys from
                  different vendors didn’t care that one key was weak.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-lg">3</span>
                <p>
                  <strong>Openness is what found the bug.</strong> Open, auditable firmware is
                  how this was discovered and fixed at all. That’s an argument for transparency,
                  not for dice on every kitchen table.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-lg">4</span>
                <p>
                  <strong>Complexity is itself a vulnerability.</strong> People who couldn’t
                  explain their own backup scheme after “upgrading” it lost funds without any
                  attacker lifting a finger.
                </p>
              </li>
            </ol>
          </Card>
          <p>
            This is exactly the trap RiskLantern exists to prevent: matching your defenses to the
            most recent scary headline instead of to your actual life. Run the assessment, see
            which threats are genuinely yours, and spend your effort where it counts.
          </p>
        </section>

        <div className="mt-12 rounded-3xl bg-gradient-to-r from-lantern-50 to-paper p-8 text-center ring-1 ring-lantern-100">
          <h2 className="text-lg font-bold">Curious what your actual top risks are?</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-stone-500">
            Three minutes, no signup, nothing leaves your browser.
          </p>
          <Link to="/assessment" className="mt-5 inline-block">
            <Button className="px-8 py-3 text-base">Light my lantern →</Button>
          </Link>
        </div>

        <p className="mt-10 text-xs leading-relaxed text-stone-300">
          Details per public disclosures (Block Engineering, July 2026) and subsequent industry
          reporting; loss estimates varied across reporting waves and remain approximate.
        </p>
      </main>
    </div>
  )
}
