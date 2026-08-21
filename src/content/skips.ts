import type { Skip } from '../lib/types'

export const SKIPS: Skip[] = [
  {
    id: 'dice',
    title: 'Rolling dice for seed entropy',
    reason:
      'Dice remove trust in a vendor’s random number generator — one specific, rare failure mode (the 2026 Coldcard bug). A reputable hardware wallet bought direct and kept updated already covers you against everything you’re likelier to face. A visibly biased die barely moves 256-bit security either way; the ritual mostly adds transcription errors and false confidence.',
    revisit:
      'Revisit if you keep life-changing funds in single-vendor single-sig AND “vendor RNG failure” keeps you up at night — then it’s a rational extra ounce of independence.',
    show: (f, tier) => !(f.has('crypto.large') && f.has('worry.vendor')) && tier < 2,
  },
  {
    id: 'airgap',
    title: 'Fully air-gapped signing',
    reason:
      'Air-gapping protects keys during transfer to an infected host — but a hardware wallet already never exposes keys to any host. Airgap does nothing against phishing your backup, bad on-device randomness, theft, fire, or signing a malicious transaction you approve on-screen. It adds cost, friction, and setup mistakes for most people.',
    revisit:
      'Revisit only if host malware is a named threat for you AND you will genuinely maintain the workflow.',
    show: (f, tier) => tier < 2 && !f.has('friction.high'),
  },
  {
    id: 'multisig',
    title: 'Multisig vaults',
    reason:
      'Multisig is the right structure for large holdings — and operational overkill below that. Every policy mistake, lost key, or undocumented step makes recovery harder without making theft much harder. One good hardware wallet with a solid backup is the right-sized tool until stakes justify the load.',
    revisit: 'Revisit when holdings grow past roughly $50–100k or you need shared control.',
    show: (_f, tier) => tier < 2,
  },
  {
    id: 'steel',
    title: 'Steel backup plates',
    reason:
      'At pocket-money amounts, paper in a dry, safe spot is proportionate. Metal earns its keep when the holding would hurt to lose and house fire is a real scenario — not before.',
    revisit: 'Revisit when your crypto becomes meaningful savings rather than spending money.',
    show: (f) => !f.has('crypto.medium') && !f.has('crypto.large'),
  },
  {
    id: 'decoy',
    title: 'Decoy wallets & duress PINs',
    reason:
      'Plausible deniability only works if the attacker can’t tell how much you actually hold. If a breach or your public posts reveal your real balance, a decoy can escalate violence rather than prevent it. Low profile beats props.',
    revisit: 'Revisit in Tier 2 territory, planned carefully as part of a full protocol.',
    show: (_f, tier) => tier < 2,
  },
  {
    id: 'vpn',
    title: 'A VPN “for security”',
    reason:
      'VPNs hide your traffic from your ISP and change your IP — they do nothing about phishing, malware, weak passwords, or SIM swaps. With HTTPS now on ~99% of browsing, the coffee-shop-wifi threat VPNs were sold on has largely evaporated.',
    revisit: 'Useful for privacy from your network provider or censorship, just not security.',
    show: () => true,
  },
  {
    id: 'clean-laptop',
    title: 'A separate “clean” laptop just for crypto',
    reason:
      'A dedicated machine you won’t actually patch, update, and keep clean is theater with a power cord. Keys that never leave a hardware wallet are already safe on your daily computer; spend the money on the wallet, not the second laptop.',
    revisit: 'Revisit only for very large holdings where you’ll genuinely maintain the discipline.',
    show: (_f, tier) => tier < 2,
  },
  {
    id: 'exotic-shamir',
    title: 'Exotic recovery schemes (7-of-12 Shamir, buried steel…)',
    reason:
      'Complexity is a vulnerability. People who cannot calmly explain their own backup scheme lose funds without any attacker involved. If your recovery plan needs a map and a novel to execute, it will fail exactly when it matters.',
    revisit: 'The bar: could a stressed loved one follow your plan? If yes, complexity is fine.',
    show: () => true,
  },
]
