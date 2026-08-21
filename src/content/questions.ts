import type { Question } from '../lib/types'

const cryptoHolder = (a: Record<string, string[]>) =>
  !(a.crypto_holdings || []).includes('none') && (a.crypto_holdings?.length ?? 0) > 0

export const QUESTIONS: Question[] = [
  // ── About you ──────────────────────────────────────────────
  {
    id: 'crypto_holdings',
    section: 'about',
    type: 'single',
    title: 'Do you hold cryptocurrency?',
    help: 'Rough ranges only — nobody sees this but you.',
    options: [
      { value: 'none', label: 'No crypto', emoji: '🏦', flags: ['crypto.none'] },
      { value: 'small', label: 'Yes, under $1,000', hint: 'Pocket money', emoji: '🪙', flags: ['crypto.small'] },
      { value: 'medium', label: 'Yes, $1,000 – $50,000', hint: 'Meaningful savings', emoji: '💰', flags: ['crypto.medium'] },
      { value: 'large', label: 'Yes, over $50,000', hint: 'Life-changing money', emoji: '💎', flags: ['crypto.large'] },
    ],
  },
  {
    id: 'public_profile',
    section: 'about',
    type: 'single',
    title: 'Are you publicly connected to crypto or wealth?',
    help: 'Think: posting about holdings, a public handle people know, speaking at events, being listed as an owner or founder.',
    options: [
      { value: 'no', label: 'No, I keep it private', emoji: '🤫', flags: ['public.no'] },
      { value: 'somewhat', label: 'Somewhat', hint: 'Occasional posts, small circles know', emoji: '🙂', flags: ['public.somewhat'] },
      { value: 'yes', label: 'Yes, openly', hint: 'Public figure, known account, doxxed', emoji: '📣', flags: ['public.yes'] },
    ],
  },
  {
    id: 'at_risk',
    section: 'about',
    type: 'single',
    title: 'Does your work or activism put you at elevated risk?',
    help: 'Journalists, activists, human-rights workers, and high-profile executives face more capable adversaries.',
    options: [
      { value: 'no', label: 'No', emoji: '👍' },
      { value: 'yes', label: 'Yes', emoji: '📰', flags: ['risk.profession'] },
    ],
  },
  {
    id: 'past_incidents',
    section: 'about',
    type: 'multi',
    title: 'Has any of this ever happened to you?',
    help: 'Past incidents are the best predictor of a repeat attempt.',
    options: [
      { value: 'phished', label: 'I was phished or scammed', flags: ['incident.phishing'] },
      { value: 'simswap', label: 'My phone number was SIM-swapped', flags: ['incident.simswap'] },
      { value: 'hacked', label: 'An account of mine was taken over', flags: ['incident.hack'] },
      { value: 'stolen', label: 'A device or wallet was stolen', flags: ['incident.theft'] },
      { value: 'nothing', label: 'No, nothing like that', flags: ['incident.none'] },
    ],
  },
  {
    id: 'travel',
    section: 'about',
    type: 'single',
    title: 'Do you travel internationally often?',
    help: 'Border crossings and unfamiliar networks change the calculus for devices and backups.',
    options: [
      { value: 'no', label: 'Rarely or never', emoji: '🏠' },
      { value: 'often', label: 'Yes, regularly', emoji: '✈️', flags: ['travel.often'] },
    ],
  },
  {
    id: 'family',
    section: 'about',
    type: 'single',
    title: 'Would anyone need access to your assets if something happened to you?',
    help: 'Partner, family, heirs. This is about availability, not attackers.',
    options: [
      { value: 'no', label: 'No, just me', emoji: '1️⃣' },
      { value: 'yes', label: 'Yes eventually', emoji: '👨‍👩‍👧', flags: ['family.yes'] },
    ],
  },

  // ── Worries ────────────────────────────────────────────────
  {
    id: 'worries',
    section: 'worries',
    type: 'multi',
    title: 'What keeps you up at night?',
    help: 'Pick anything that worries you — including “not sure”. We’ll weigh your answers against what actually happens to people.',
    options: [
      { value: 'scams', label: 'Scams & fake support', emoji: '🎣', flags: ['worry.phishing'] },
      { value: 'hackers', label: 'Hackers breaking into accounts', emoji: '🕵️', flags: ['worry.hacking'] },
      { value: 'simswap', label: 'SIM swap', emoji: '📱', flags: ['worry.simswap'] },
      { value: 'malware', label: 'Malware & viruses', emoji: '🐛', flags: ['worry.malware'] },
      { value: 'theft', label: 'Devices or backups stolen', emoji: '🎒', flags: ['worry.theft'] },
      { value: 'violence', label: 'Physical confrontation', emoji: '⚠️', flags: ['worry.coercion'] },
      { value: 'losing', label: 'Losing access myself', emoji: '🔥', flags: ['worry.loss'] },
      { value: 'vendor', label: 'My wallet company failing me', emoji: '🏭', flags: ['worry.vendor'] },
      { value: 'privacy', label: 'People finding out what I hold', emoji: '🕶️', flags: ['worry.privacy'] },
      { value: 'unsure', label: 'Not sure — show me what matters', emoji: '💡', flags: ['worry.unsure'] },
    ],
  },

  // ── Current setup ──────────────────────────────────────────
  {
    id: 'pm',
    section: 'setup',
    type: 'single',
    title: 'How do you manage passwords?',
    options: [
      { value: 'all', label: 'Password manager everywhere', hint: 'Bitwarden, 1Password, iCloud Keychain…', emoji: '🔐', flags: ['pm.all'] },
      { value: 'some', label: 'For some accounts', emoji: '🌗', flags: ['pm.some'] },
      { value: 'none', label: 'In my head / browser / notes', emoji: '🧠', flags: ['pm.none'] },
    ],
  },
  {
    id: 'email_mfa',
    section: 'setup',
    type: 'single',
    title: 'What protects your main email account besides the password?',
    help: 'Your inbox is the master key: whoever controls it can reset almost everything else.',
    options: [
      { value: 'none', label: 'Nothing — password only', emoji: '🚪', flags: ['mfa.none'] },
      { value: 'sms', label: 'Text message codes (SMS)', emoji: '💬', flags: ['mfa.sms'] },
      { value: 'app', label: 'Authenticator app', hint: 'Google Authenticator, Authy…', emoji: '📲', flags: ['mfa.app'] },
      { value: 'key', label: 'Passkey or security key', hint: 'Face ID, YubiKey…', emoji: '🔑', flags: ['mfa.key'] },
    ],
  },
  {
    id: 'sms_money',
    section: 'setup',
    type: 'single',
    title: 'Do any money accounts rely on SMS codes?',
    help: 'Bank, exchange, broker — anywhere text messages are your second factor or recovery method.',
    options: [
      { value: 'yes', label: 'Yes', emoji: '💬', flags: ['sms.money'] },
      { value: 'no', label: 'No', emoji: '🙅', flags: ['sms.no'] },
      { value: 'unsure', label: 'Not sure', emoji: '🤷', flags: ['sms.unsure'] },
    ],
  },
  {
    id: 'updates',
    section: 'setup',
    type: 'single',
    title: 'Do your phone and computer install updates automatically?',
    options: [
      { value: 'yes', label: 'Yes, automatic', emoji: '✅', flags: ['updates.on'] },
      { value: 'no', label: 'No, I delay them', emoji: '⏸️', flags: ['updates.off'] },
      { value: 'unsure', label: 'Not sure', emoji: '🤷', flags: ['updates.unsure'] },
    ],
  },

  // Crypto-only questions
  {
    id: 'hww',
    section: 'setup',
    type: 'single',
    title: 'Do you use a hardware wallet?',
    help: 'A small dedicated device (Trezor, Ledger, Coldcard…) that keeps your keys off your computer.',
    showIf: cryptoHolder,
    options: [
      { value: 'yes', label: 'Yes', emoji: '🔌', flags: ['hww.yes'] },
      { value: 'no', label: 'No — app or exchange only', emoji: '💻', flags: ['hww.no'] },
      { value: 'unknown', label: 'Not sure what that is', emoji: '❓', flags: ['hww.unknown'] },
    ],
  },
  {
    id: 'seed_handling',
    section: 'setup',
    type: 'single',
    title: 'Have your recovery words ever touched a computer or phone?',
    help: 'Typed into a website, saved as a photo, pasted into notes or a cloud doc.',
    showIf: cryptoHolder,
    options: [
      { value: 'never', label: 'Never — paper/metal only', emoji: '🛡️', flags: ['seed.never'] },
      { value: 'typed', label: 'Yes, at least once', emoji: '😬', flags: ['seed.typed'] },
      { value: 'unsure', label: 'Not sure', emoji: '🤷', flags: ['seed.unsure'] },
    ],
  },
  {
    id: 'backup',
    section: 'setup',
    type: 'single',
    title: 'Where does your seed backup live?',
    showIf: cryptoHolder,
    options: [
      { value: 'paper-one', label: 'One copy on paper', emoji: '📄', flags: ['backup.single-paper'] },
      { value: 'metal', label: 'Metal backup', emoji: '🔩', flags: ['backup.metal'] },
      { value: 'multi', label: 'Multiple copies, separate places', emoji: '🗺️', flags: ['backup.multi'] },
      { value: 'digital', label: 'Photo, note, or cloud file', emoji: '☁️', flags: ['backup.digital'] },
      { value: 'none', label: 'No backup', emoji: '🕳️', flags: ['backup.none'] },
    ],
  },
  {
    id: 'verify',
    section: 'setup',
    type: 'single',
    title: 'When you send crypto, how do you check the address?',
    showIf: cryptoHolder,
    options: [
      { value: 'device', label: 'On the hardware wallet screen', emoji: '🛡️', flags: ['verify.device'] },
      { value: 'computer', label: 'On my computer or phone screen', emoji: '🖥️', flags: ['verify.computer'] },
      { value: 'na', label: 'I don’t send transactions', emoji: '💤' },
    ],
  },
  {
    id: 'passphrase',
    section: 'setup',
    type: 'single',
    title: 'Do you use a passphrase (“25th word”) on your wallet?',
    help: 'An extra word only you know, creating hidden wallets on top of the seed.',
    showIf: cryptoHolder,
    options: [
      { value: 'yes', label: 'Yes', emoji: '🔑', flags: ['passphrase.yes'] },
      { value: 'no', label: 'No', emoji: '➖', flags: ['passphrase.no'] },
      { value: 'unknown', label: 'Never heard of it', emoji: '❓', flags: ['passphrase.unknown'] },
    ],
  },

  // ── Friction ───────────────────────────────────────────────
  {
    id: 'friction',
    section: 'friction',
    type: 'single',
    title: 'How much effort are you honestly willing to put in?',
    help: 'There’s no wrong answer. A plan you actually finish beats a perfect one you abandon.',
    options: [
      { value: 'low', label: 'Small changes only', hint: 'Under an hour, then done', emoji: '🌤️', flags: ['friction.low'] },
      { value: 'medium', label: 'A solid afternoon', hint: 'Worth it for real protection', emoji: '⛅', flags: ['friction.medium'] },
      { value: 'high', label: 'Whatever it takes', hint: 'Life-changing money changes the math', emoji: '⛰️', flags: ['friction.high'] },
    ],
  },
]
