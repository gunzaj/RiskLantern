import type { Question } from '../lib/types'

const cryptoHolder = (a: Record<string, string[]>) =>
  !(a.crypto_holdings || []).includes('none') && (a.crypto_holdings?.length ?? 0) > 0

const moneyValues = (a: Record<string, string[]>) => a.money_accounts ?? []
const hasMoney = (a: Record<string, string[]>, ...values: string[]) =>
  values.some((v) => moneyValues(a).includes(v))
const hasBankOrBroker = (a: Record<string, string[]>) =>
  hasMoney(a, 'bank', 'broker', 'retirement')
const hasAnyMoneyAccount = (a: Record<string, string[]>) =>
  moneyValues(a).length > 0 && !moneyValues(a).includes('none')
// Crypto branch opens when the user says they hold crypto. If money_accounts
// was never answered (old saved plans), fall back to always showing it so
// legacy answers still work.
const cryptoSelected = (a: Record<string, string[]>) => {
  if (!a.money_accounts || a.money_accounts.length === 0) return true
  return moneyValues(a).includes('crypto')
}

export const QUESTIONS: Question[] = [
  // ── The basics: accounts and habits everyone has ───────────
  {
    id: 'pm',
    section: 'setup',
    type: 'single',
    title: 'How do you manage passwords?',
    options: [
      { value: 'all', label: 'Password manager everywhere', hint: 'Bitwarden, 1Password, iCloud Keychain…', emoji: '🔐', flags: ['pm.all'] },
      { value: 'some', label: 'Password manager for some accounts', emoji: '🌗', flags: ['pm.some'] },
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
      { value: 'none', label: 'Nothing, password only', emoji: '🚪', flags: ['mfa.none'] },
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
    help: 'Bank, exchange, broker. Anywhere text messages are your second factor or recovery method.',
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
  {
    id: 'device_backup',
    section: 'setup',
    type: 'single',
    title: 'If your phone died tomorrow, would your photos and files survive?',
    help: 'Automatic cloud or computer backups, not just photos on the device.',
    options: [
      { value: 'yes', label: 'Yes, backed up automatically', emoji: '☁️', flags: ['devicebackup.yes'] },
      { value: 'partial', label: 'Some things, not everything', emoji: '🌗', flags: ['devicebackup.partial'] },
      { value: 'no', label: 'No backup', emoji: '🕳️', flags: ['devicebackup.no'] },
      { value: 'unsure', label: 'Not sure', emoji: '🤷', flags: ['devicebackup.unsure'] },
    ],
  },

  // ── About you: life context that shapes your risks ─────────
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
      { value: 'breach', label: 'My email or other personal data was part of a data breach', flags: ['incident.breach'] },
      { value: 'stolen', label: 'A device or wallet was stolen', flags: ['incident.theft'] },
      { value: 'nothing', label: 'No, nothing like that', flags: ['incident.none'], exclusive: true },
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

  // ── Money: what you hold shapes everything after this ──
  {
    id: 'money_accounts',
    section: 'about',
    type: 'multi',
    title: 'Do you have any of these money accounts?',
    help: 'Bank, investments, retirement, crypto. Pick all that apply — the next questions adapt to what you pick.',
    options: [
      { value: 'bank', label: 'Bank / savings account', emoji: '🏦', flags: ['money.bank'] },
      { value: 'broker', label: 'Brokerage / stocks / ETFs', hint: 'Trading app, broker, fund platform', emoji: '📈', flags: ['money.broker'] },
      { value: 'retirement', label: 'Retirement / pension', hint: '401(k), IRA, workplace pension', emoji: '🏖️', flags: ['money.retirement'] },
      { value: 'crypto', label: 'Crypto (self-custody or exchange)', emoji: '🪙', flags: ['money.crypto'] },
      { value: 'none', label: 'None of these', emoji: '➖', flags: ['money.none'], exclusive: true },
    ],
  },
  {
    id: 'invest_size',
    section: 'about',
    type: 'single',
    title: 'Roughly how much do your bank + investment accounts hold combined?',
    help: 'Excluding crypto — we ask about that separately. Rough ranges only, nobody sees this but you.',
    showIf: hasBankOrBroker,
    options: [
      { value: 'small', label: 'Under $10,000', emoji: '🪙', flags: ['invest.small'] },
      { value: 'medium', label: '$10,000 to $100,000', emoji: '💰', flags: ['invest.medium'] },
      { value: 'large', label: 'Over $100,000', emoji: '💎', flags: ['invest.large'] },
    ],
  },
  {
    id: 'money_mfa',
    section: 'setup',
    type: 'single',
    title: 'What protects your most important money account besides the password?',
    help: 'Bank, broker, or retirement — the one you would least want to lose.',
    showIf: hasBankOrBroker,
    options: [
      { value: 'none', label: 'Nothing, password only', emoji: '🚪', flags: ['moneymfa.none'] },
      { value: 'sms', label: 'Text message codes (SMS)', emoji: '💬', flags: ['moneymfa.sms'] },
      { value: 'app', label: 'Authenticator app', emoji: '📲', flags: ['moneymfa.app'] },
      { value: 'key', label: 'Passkey or security key', emoji: '🔑', flags: ['moneymfa.key'] },
      { value: 'unsure', label: 'Not sure', emoji: '🤷', flags: ['moneymfa.unsure'] },
    ],
  },
  {
    id: 'money_alerts',
    section: 'setup',
    type: 'single',
    title: 'Do you get instant alerts when money moves?',
    help: 'Push, text, or email alerts for logins, transfers, and withdrawals.',
    showIf: hasAnyMoneyAccount,
    options: [
      { value: 'yes', label: 'Yes, alerts on', emoji: '🔔', flags: ['alerts.yes'] },
      { value: 'no', label: 'No', emoji: '🔕', flags: ['alerts.no'] },
      { value: 'unsure', label: 'Not sure', emoji: '🤷', flags: ['alerts.unsure'] },
    ],
  },

  // ── Worries ────────────────────────────────────────────────
  {
    id: 'worries',
    section: 'worries',
    type: 'multi',
    title: 'What keeps you up at night?',
    help: 'Pick anything that worries you, including "not sure". We\'ll weigh your answers against what actually happens to people.',
    options: [
      { value: 'scams', label: 'Scams & fake support', emoji: '🎣', flags: ['worry.phishing'] },
      { value: 'hackers', label: 'Hackers breaking into accounts', emoji: '🕵️', flags: ['worry.hacking'] },
      { value: 'banktakeover', label: 'Someone draining my bank / broker', emoji: '🏦', flags: ['worry.banktakeover'] },
      { value: 'investscam', label: 'Investment scams & fake advisors', emoji: '💸', flags: ['worry.investscam'] },
      { value: 'identity', label: 'Identity theft', emoji: '🪪', flags: ['worry.identity'] },
      { value: 'simswap', label: 'SIM swap', emoji: '📱', flags: ['worry.simswap'] },
      { value: 'malware', label: 'Malware & viruses', emoji: '🐛', flags: ['worry.malware'] },
      { value: 'theft', label: 'Devices or backups stolen', emoji: '🎒', flags: ['worry.theft'] },
      { value: 'violence', label: 'Physical confrontation', emoji: '⚠️', flags: ['worry.coercion'] },
      { value: 'losing', label: 'Losing access myself', emoji: '🔥', flags: ['worry.loss'] },
      { value: 'dataloss', label: 'Losing photos & files', emoji: '🖼️', flags: ['worry.dataloss'] },
      { value: 'vendor', label: 'My wallet company failing me', emoji: '🏭', flags: ['worry.vendor'] },
      { value: 'privacy', label: 'People finding out what I hold', emoji: '🕶️', flags: ['worry.privacy'] },
      { value: 'unsure', label: 'Not sure, show me what matters', emoji: '💡', flags: ['worry.unsure'] },
    ],
  },

  // ── Crypto: only shown to holders, most advanced last ──────
  {
    id: 'crypto_holdings',
    section: 'setup',
    type: 'single',
    title: 'Do you hold cryptocurrency?',
    help: 'Rough ranges only. Nobody sees this but you.',
    showIf: cryptoSelected,
    options: [
      { value: 'none', label: 'No crypto', emoji: '🏦', flags: ['crypto.none'] },
      { value: 'small', label: 'Yes, under $1,000', hint: 'Pocket money', emoji: '🪙', flags: ['crypto.small'] },
      { value: 'medium', label: 'Yes, $1,000 to $50,000', hint: 'Meaningful savings', emoji: '💰', flags: ['crypto.medium'] },
      { value: 'large', label: 'Yes, over $50,000', hint: 'Life-changing money', emoji: '💎', flags: ['crypto.large'] },
    ],
  },
  {
    id: 'hww',
    section: 'setup',
    type: 'single',
    title: 'Do you use a hardware wallet?',
    help: 'A small dedicated device (Trezor, Ledger, Coldcard…) that keeps your keys off your computer.',
    showIf: cryptoHolder,
    options: [
      { value: 'yes', label: 'Yes', emoji: '🔌', flags: ['hww.yes'] },
      { value: 'no', label: 'No, app or exchange only', emoji: '💻', flags: ['hww.no'] },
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
      { value: 'never', label: 'Never, paper or metal only', emoji: '🛡️', flags: ['seed.never'] },
      { value: 'typed', label: 'Yes, at least once', emoji: '😬', flags: ['seed.typed'] },
      { value: 'unsure', label: 'Not sure', emoji: '🤷', flags: ['seed.unsure'] },
    ],
  },
  {
    id: 'backup',
    section: 'setup',
    type: 'multi',
    title: 'Where does your seed backup live?',
    help: 'Pick all that apply. Multiple copies in different places are common.',
    showIf: cryptoHolder,
    options: [
      { value: 'paper-one', label: 'One copy on paper', emoji: '📄', flags: ['backup.single-paper'] },
      { value: 'metal', label: 'Metal backup', emoji: '🔩', flags: ['backup.metal'] },
      { value: 'multi', label: 'Multiple copies, separate places', emoji: '🗺️', flags: ['backup.multi'] },
      { value: 'digital', label: 'Photo, note, or cloud file', emoji: '☁️', flags: ['backup.digital'] },
      { value: 'none', label: 'No backup', emoji: '🕳️', flags: ['backup.none'], exclusive: true },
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
      { value: 'na', label: "I don't send transactions", emoji: '💤', flags: ['verify.na'] },
    ],
  },
  {
    id: 'passphrase',
    section: 'setup',
    type: 'single',
    title: 'Do you use a passphrase ("25th word") on your wallet?',
    help: 'An extra word only you know, creating hidden wallets on top of the seed.',
    showIf: cryptoHolder,
    options: [
      { value: 'yes', label: 'Yes', emoji: '🔑', flags: ['passphrase.yes'] },
      { value: 'no', label: 'No', emoji: '➖', flags: ['passphrase.no'] },
      { value: 'unknown', label: 'Never heard of it', emoji: '❓', flags: ['passphrase.unknown'] },
    ],
  },
]
