import type { Threat } from '../lib/types'

const has = (f: Set<string>, ...keys: string[]) => keys.some((k) => f.has(k))

export const THREATS: Threat[] = [
  {
    id: 'phishing',
    name: "Scams and fake messages",
    blurb:
      'Fake emails, texts, support agents and websites that trick you into handing over credentials or recovery words. By far the most common way people lose money and accounts.',
    likelihood: (f) =>
      Math.min(
        3,
        2 +
          (has(f, 'crypto.small', 'crypto.medium', 'crypto.large') ? 0.5 : 0) +
          (has(f, 'public.somewhat', 'public.yes') ? 0.5 : 0) +
          (f.has('incident.phishing') ? 0.5 : 0) -
          // A passkey refuses to work on a fake site; a password manager will
          // not fill a password in on one.
          (f.has('mfa.key') ? 0.3 : f.has('mfa.app') ? 0.15 : 0) -
          (f.has('pm.all') ? 0.15 : 0),
      ),
    impact: (f) => (has(f, 'crypto.small', 'crypto.medium', 'crypto.large') ? 3 : 2),
  },
  {
    id: 'password-reuse',
    name: "Reused and leaked passwords",
    blurb:
      "One broken-into website hands criminals the password you use everywhere else. They then try it automatically on your email, bank and exchange accounts.",
    likelihood: (f) =>
      Math.min(
        3,
        2 +
          // A habit in place earns credit: a manager for every account is
          // clearly better than one for some, which beats none at all.
          (f.has('pm.none') ? 0.5 : f.has('pm.all') ? -0.6 : f.has('pm.some') ? -0.1 : 0) +
          (f.has('incident.breach') ? 0.5 : 0) +
          (f.has('incident.hack') ? 0.5 : 0),
      ),
    impact: () => 2.5,
  },
  {
    id: 'sim-swap',
    name: "Someone taking over your phone number",
    blurb:
      'An attacker convinces or bribes your phone carrier to move your number to their SIM, intercepting SMS codes and resets for your most important accounts.',
    likelihood: (f) =>
      Math.min(
        3,
        (has(f, 'mfa.sms', 'sms.money') ? 2 : f.has('sms.unsure') ? 1.25 : 0.5) +
          (has(f, 'crypto.medium', 'crypto.large') ? 0.5 : 0) +
          (f.has('incident.simswap') ? 0.5 : 0),
      ),
    impact: (f) => (has(f, 'crypto.medium', 'crypto.large') ? 3 : 2.5),
  },
  {
    id: 'money-takeover',
    name: "Someone getting into your bank or investment account",
    blurb:
      'Stolen passwords, intercepted SMS codes, or a reset through your inbox let an attacker log in as you and move money out. Works against banks, brokers, and retirement accounts alike.',
    likelihood: (f) =>
      Math.min(
        3,
        (has(f, 'money.bank', 'money.broker', 'money.retirement') ? 1.5 : 0.4) +
          (has(f, 'moneymfa.none') ? 0.8 : 0) +
          (has(f, 'moneymfa.sms', 'moneymfa.unsure') ? 0.5 : 0) +
          (has(f, 'mfa.sms', 'sms.money') ? 0.3 : 0) +
          (has(f, 'incident.hack', 'incident.breach') ? 0.4 : 0) -
          (has(f, 'moneymfa.app', 'moneymfa.key') && !f.has('moneymfa.sms') ? 0.4 : 0) -
          (f.has('alerts.yes') ? 0.15 : 0),
      ),
    impact: (f) =>
      has(f, 'invest.large') ? 3 : has(f, 'invest.medium') ? 2.5 : has(f, 'money.bank', 'money.broker', 'money.retirement') ? 2 : 1.5,
  },
  {
    id: 'investment-scams',
    name: "Investment scams and fake advisors",
    blurb:
      "Long friendly chats that end in a fake investment, fake trading platforms, tipsters promising \"guaranteed returns\", and fake support staff. The fastest-growing way ordinary people lose money, and no hacking is needed.",
    likelihood: (f) =>
      Math.min(
        3,
        1.5 +
          (has(f, 'money.broker', 'money.crypto') ? 0.5 : 0) +
          (has(f, 'public.somewhat', 'public.yes') ? 0.4 : 0) +
          (has(f, 'incident.phishing') ? 0.4 : 0),
      ),
    impact: (f) =>
      has(f, 'invest.large', 'crypto.large') ? 3 : has(f, 'invest.medium', 'crypto.medium') ? 2.5 : 2,
  },
  {
    id: 'identity-theft',
    name: "Someone using your identity",
    blurb:
      'Leaked personal data gets reused to open credit, loans, or phone contracts in your name. You usually get the money back, but cleanup costs weeks.',
    likelihood: (f) =>
      Math.min(
        3,
        1.4 +
          (has(f, 'incident.breach') ? 0.5 : 0) +
          (has(f, 'incident.hack') ? 0.3 : 0) +
          (has(f, 'public.yes', 'public.somewhat') ? 0.3 : 0),
      ),
    impact: () => 2,
  },
  {
    id: 'data-loss',
    name: "Losing photos, files and logins",
    blurb:
      'A dead phone, ransomware, or a forgotten password with no recovery path. No attacker needed, and for most people this is more likely than any targeted hack.',
    likelihood: (f) =>
      Math.min(
        3,
        1.2 -
          (f.has('devicebackup.yes') ? 0.4 : 0) +
          (has(f, 'devicebackup.no') ? 0.9 : 0) +
          (has(f, 'devicebackup.partial', 'devicebackup.unsure') ? 0.4 : 0) +
          (has(f, 'pm.none') ? 0.3 : 0) +
          (has(f, 'family.yes') ? 0.2 : 0),
      ),
    impact: (f) => (has(f, 'family.yes') ? 2.5 : 2),
  },
  {
    id: 'malware',
    name: "Viruses and harmful apps",
    blurb:
      'Infected apps, pirated software and malicious browser extensions can steal passwords, swap wallet addresses you paste, or spy on everything you do.',
    likelihood: (f) =>
      Math.min(
        3,
        1.5 +
          (has(f, 'crypto.small', 'crypto.medium', 'crypto.large') ? 0.5 : 0) +
          (has(f, 'updates.off', 'updates.unsure') ? 0.5 : f.has('updates.partial') ? 0.3 : f.has('updates.on') ? -0.3 : 0),
      ),
    impact: (f) => (has(f, 'crypto.small', 'crypto.medium', 'crypto.large') ? 3 : 2),
  },
  {
    id: 'remote-key-theft',
    name: "Crypto keys stolen from your phone or computer",
    blurb:
      'If your keys or recovery words ever touch an internet-connected computer, malware can copy them. This is what hardware wallets exist to prevent.',
    likelihood: (f) => {
      if (!has(f, 'crypto.small', 'crypto.medium', 'crypto.large')) return 0.5
      // Where the keys live decides this one. A wallet app keeps them on a
      // device that browses the web; a hardware wallet keeps them off it; on
      // an exchange you hold no keys at all (the account is the risk there).
      let base = 2.5
      if (f.has('custody.hot')) base = f.has('hww.yes') ? 2 : 2.5
      else if (f.has('hww.yes')) base = 1
      else if (f.has('custody.exchange')) base = 1.2
      // Typing the words into the app wallet they belong to is how those apps
      // work. Anywhere else (or an old answer that never said where) counts.
      const saidWhere = has(f, 'seedtyped.hotapp', 'seedtyped.hwdevice', 'seedtyped.exposed', 'seedtyped.unsure')
      if (has(f, 'seedtyped.exposed', 'seedtyped.hwdevice') || (f.has('seed.typed') && !saidWhere)) base += 0.5
      else if (f.has('seed.never')) base -= 0.2
      return Math.min(3, base)
    },
    impact: () => 3,
  },
  {
    id: 'physical-theft',
    name: "Stolen devices or backups",
    blurb:
      'A stolen phone or laptop, a visitor in your home, a lost bag with your backup inside. Physical risk grows when you are known to hold crypto.',
    likelihood: (f) =>
      Math.min(
        3,
        0.75 +
          (f.has('crypto.large') ? 0.75 : 0) +
          (f.has('crypto.medium') ? 0.4 : 0) +
          (f.has('public.yes') ? 0.5 : 0) +
          (f.has('travel.often') ? 0.35 : 0) +
          (f.has('incident.theft') ? 0.5 : 0),
      ),
    impact: (f) => (has(f, 'crypto.medium', 'crypto.large') ? 2.5 : 2),
  },
  {
    id: 'coercion',
    name: "Being threatened or robbed for your crypto",
    blurb:
      'Being threatened or attacked because someone knows you hold crypto. Real and rising, but concentrated among publicly-known, high-value holders.',
    likelihood: (f) =>
      Math.min(
        3,
        0.25 +
          (f.has('public.yes') && f.has('crypto.large') ? 1.5 : 0) +
          (f.has('public.somewhat') && f.has('crypto.large') ? 0.75 : 0) +
          (f.has('crypto.large') && !has(f, 'public.yes', 'public.somewhat') ? 0.35 : 0),
      ),
    impact: () => 3,
  },
  {
    id: 'loss',
    name: "Locking yourself out for good",
    blurb:
      'Fire, flood, forgotten passwords, thrown-out laptops, or passing away without a plan. Statistically one of the biggest ways crypto is permanently lost.',
    likelihood: (f) => {
      if (!has(f, 'crypto.small', 'crypto.medium', 'crypto.large'))
        return Math.min(3, 1.2 + (f.has('family.yes') ? 0.3 : 0))
      let base = 1.2
      if (has(f, 'backup.none', 'backup.digital')) base = 2.5
      else if (has(f, 'backup.single-paper')) base = 1.8
      else if (has(f, 'backup.metal', 'backup.multi')) base = 1.1
      return Math.min(3, base + (f.has('family.yes') ? 0.3 : 0))
    },
    impact: (f) => (has(f, 'crypto.small', 'crypto.medium', 'crypto.large') ? 3 : 2),
  },
  {
    id: 'supply-chain',
    name: "A wallet, app or update you trusted going wrong",
    blurb:
      'A bug or backdoor in a wallet, app or update you trusted. Rare, but it can affect many users at once.',
    likelihood: (f) =>
      has(f, 'crypto.small', 'crypto.medium', 'crypto.large')
        ? has(f, 'hww.yes', 'custody.exchange')
          ? 1.2
          : 0.6
        : 0.3,
    impact: () => 3,
  },
  {
    id: 'targeting',
    name: "People finding out what you own",
    blurb:
      'Public posts, leaked databases and doxxing connect your name to your holdings, turning every other threat on this list from random to targeted.',
    likelihood: (f) =>
      Math.min(
        3,
        0.5 +
          (f.has('public.yes') ? 1.5 : 0) +
          (f.has('public.somewhat') ? 0.75 : 0) +
          (f.has('crypto.large') ? 0.5 : 0),
      ),
    impact: () => 2,
  },
]
