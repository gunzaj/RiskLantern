import type { Question } from '../lib/types'

const cryptoHolder = (a: Record<string, string[]>) =>
  !(a.crypto_holdings || []).includes('none') && (a.crypto_holdings?.length ?? 0) > 0

// Recovery words only exist when you hold the crypto yourself, in a wallet app
// or on a hardware wallet. Someone with coins only on an exchange never saw
// any, so asking them would just confuse. Until "where is it?" is answered
// (or when the answer is "not sure") we cannot tell, so the questions stay.
const whereValues = (a: Record<string, string[]>) => a.crypto_where ?? []
const holdsOwnKeys = (a: Record<string, string[]>) =>
  cryptoHolder(a) && !(whereValues(a).length === 1 && whereValues(a)[0] === 'exchange')
// A passphrase is a hardware wallet feature. Asked when one is in use, or
// when we do not know yet.
const mayUseHardwareWallet = (a: Record<string, string[]>) =>
  cryptoHolder(a) && (whereValues(a).length === 0 || whereValues(a).includes('cold'))

// Only incidents with a step-by-step guide get the "was this recent?" follow-up.
const GUIDED_INCIDENTS = ['phished', 'hacked', 'stolen']
const pastIncident = (a: Record<string, string[]>, value: string) => (a.past_incidents ?? []).includes(value)
const hasGuidedIncident = (a: Record<string, string[]>) => GUIDED_INCIDENTS.some((v) => pastIncident(a, v))
// "Where did you type them?" only makes sense after "yes" or "not sure".
const typedOrUnsure = (a: Record<string, string[]>) =>
  (a.seed_handling ?? []).some((v) => v === 'typed' || v === 'unsure')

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

// Before "Which of these do you have?" existed, nothing is known about what
// the person holds, so nothing may be hidden from them.
const legacyMoney = (a: Record<string, string[]>) => moneyValues(a).length === 0

// Product names people recognise even when the category word means nothing to
// them. Proper names only: they are shown as-is in every language.
const PASSWORD_MANAGERS = ['Bitwarden', '1Password', 'iCloud Keychain', 'Apple Passwords', 'Proton Pass', 'KeePassXC', 'Dashlane', 'NordPass', 'Keeper', 'LastPass', 'Enpass']
const BROWSERS = ['Chrome', 'Safari', 'Edge', 'Firefox', 'Brave', 'Opera', 'Samsung Internet']
const AUTHENTICATOR_APPS = ['Google Authenticator', 'Microsoft Authenticator', 'Authy', '2FAS', 'Aegis', 'Proton Authenticator', 'Ente Auth', 'Duo Mobile', 'Bitwarden Authenticator', '1Password', 'Yubico Authenticator', 'FreeOTP', 'LastPass Authenticator']
const PASSKEYS_AND_KEYS = ['Face ID', 'Touch ID', 'Windows Hello', 'YubiKey', 'Google Titan Key', 'Trezor', 'Ledger', 'Nitrokey', 'Token2', 'Feitian']
const DEVICE_BACKUPS = ['iCloud', 'Google One', 'Google Photos', 'OneDrive', 'Dropbox', 'Time Machine', 'Samsung Cloud', 'Proton Drive', 'Backblaze']
const BROKERS = ['Fidelity', 'Charles Schwab', 'Vanguard', 'Robinhood', 'Interactive Brokers', 'E*TRADE', 'eToro', 'Trading 212', 'Trade Republic', 'Scalable Capital', 'DEGIRO', 'XTB', 'Revolut']
const EXCHANGES = ['Coinbase', 'Binance', 'Kraken', 'Bitstamp', 'Crypto.com', 'Bybit', 'OKX', 'Gemini', 'Bitpanda', 'Revolut', 'PayPal', 'Robinhood', 'eToro']
const WALLET_APPS = ['MetaMask', 'Trust Wallet', 'Phantom', 'Exodus', 'Coinbase Wallet', 'Rabby', 'BlueWallet', 'Electrum', 'Muun', 'Wallet of Satoshi', 'Rainbow', 'Atomic Wallet']
const HARDWARE_WALLETS = ['Trezor', 'Ledger', 'Coldcard', 'BitBox', 'Blockstream Jade', 'Keystone', 'Foundation Passport', 'Tangem', 'SafePal', 'OneKey', 'GridPlus Lattice']
const CRYPTO_PLACES = ['Coinbase', 'Binance', 'Kraken', 'Revolut', 'MetaMask', 'Trust Wallet', 'Phantom', 'Exodus', 'Trezor', 'Ledger']
const METAL_BACKUPS = ['Cryptosteel', 'Billfodl', 'Trezor Keep Metal', 'Blockplate', 'Cryptotag']
const ONLINE_STORAGE = ['iCloud', 'Google Drive', 'Google Photos', 'Dropbox', 'OneDrive', 'Apple Notes', 'Google Keep', 'Evernote', 'Notion', 'Gmail', 'WhatsApp', 'Telegram']

// Writing rules for everything below: say what the person sees or does, not
// what the industry calls it. The industry word goes in the hint ("Called a
// passkey") so people who know it still recognise the answer. Every term a
// newcomer could trip over (recovery words, passphrase, address) is explained
// in the help line of the question that uses it.
export const QUESTIONS: Question[] = [
  // ── The basics: accounts and habits everyone has ───────────
  {
    id: 'pm',
    section: 'setup',
    type: 'single',
    title: 'Where do you keep your passwords?',
    help: 'A password manager is an app that remembers all your passwords for you, so every account can have a different one.',
    options: [
      { value: 'all', label: 'In a password manager, for all my accounts', hint: 'Bitwarden, 1Password, iCloud Keychain…', examples: PASSWORD_MANAGERS, icon: 'lock', flags: ['pm.all'] },
      { value: 'some', label: 'In a password manager, but only for some accounts', examples: PASSWORD_MANAGERS, icon: 'half', flags: ['pm.some'] },
      { value: 'browser', label: 'My browser saves them for me', hint: 'Chrome, Safari, Edge…', examples: BROWSERS, icon: 'globe', flags: ['pm.some'] },
      { value: 'none', label: 'I remember them or write them down', hint: 'In my head, on paper, in a notes app', icon: 'note', flags: ['pm.none'] },
    ],
  },
  {
    id: 'email_mfa',
    section: 'setup',
    // Multi: most providers let several methods be on at once, and the weakest
    // one that is on is the one an attacker goes for.
    type: 'multi',
    title: 'What do you need to log in to your main email, besides the password?',
    help: 'Your email is the key to everything else: whoever gets in can reset your other passwords. Many accounts have more than one of these switched on. Tick every one you use.',
    options: [
      { value: 'none', label: 'Nothing else, just the password', icon: 'unlock', flags: ['mfa.none'], exclusive: true },
      { value: 'sms', label: 'A code sent by text message (SMS)', icon: 'message', flags: ['mfa.sms'] },
      { value: 'app', label: 'A code from an app on my phone', hint: 'Called an authenticator app: Google Authenticator, Authy…', examples: AUTHENTICATOR_APPS, icon: 'smartphone', flags: ['mfa.app'] },
      // Approving a pop-up is about as strong as an app code, so it scores the same.
      { value: 'push', label: 'I tap "Yes, it\'s me" on my phone', hint: 'A pop-up from Google, Microsoft or Apple', icon: 'bell', flags: ['mfa.app'] },
      { value: 'key', label: 'My fingerprint, my face, or a security key', hint: 'Called a passkey: Face ID, Windows Hello, YubiKey…', examples: PASSKEYS_AND_KEYS, icon: 'key', flags: ['mfa.key'] },
      // Treated like having nothing: the plan then walks them through checking.
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['mfa.unsure'], exclusive: true },
    ],
  },
  {
    id: 'sms_money',
    section: 'setup',
    type: 'single',
    title: 'Does your bank, or any other money account, send you login codes by text message?',
    help: 'Bank, investment app, crypto exchange. Codes sent by text message are the easiest ones for criminals to steal.',
    options: [
      { value: 'yes', label: 'Yes', icon: 'message', flags: ['sms.money'] },
      { value: 'no', label: 'No', icon: 'x', flags: ['sms.no'] },
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['sms.unsure'] },
    ],
  },
  {
    id: 'updates',
    section: 'setup',
    type: 'single',
    title: 'Do your phone and your computer install updates on their own?',
    help: 'Updates close security holes that criminals already know about. Phones usually update by themselves; computers often wait until you click.',
    // Phone and computer are asked apart because they behave differently: a
    // phone that updates itself says nothing about the laptop next to it.
    options: [
      { value: 'yes', label: 'Yes, all my devices do', hint: 'Also pick this if a phone is all you have', icon: 'checkCircle', flags: ['updates.on'] },
      { value: 'phone', label: 'My phone does, my computer does not', icon: 'smartphone', flags: ['updates.partial'] },
      { value: 'computer', label: 'My computer does, my phone does not', icon: 'laptop', flags: ['updates.partial'] },
      { value: 'no', label: 'Neither. I do it later or not at all', icon: 'pause', flags: ['updates.off'] },
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['updates.unsure'] },
    ],
  },
  {
    id: 'device_backup',
    section: 'setup',
    type: 'single',
    title: 'If your phone broke or got lost tomorrow, would you still have your photos and files?',
    help: 'A backup is a second copy that is saved automatically, for example online or on a computer.',
    options: [
      { value: 'yes', label: 'Yes, everything is copied automatically', examples: DEVICE_BACKUPS, icon: 'cloud', flags: ['devicebackup.yes'] },
      { value: 'partial', label: 'Some things, but not everything', examples: DEVICE_BACKUPS, icon: 'half', flags: ['devicebackup.partial'] },
      { value: 'no', label: 'No, they only exist on my phone', icon: 'ban', flags: ['devicebackup.no'] },
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['devicebackup.unsure'] },
    ],
  },

  // ── About you: life context that shapes your risks ─────────
  {
    id: 'past_incidents',
    section: 'about',
    type: 'multi',
    title: 'Has any of this ever happened to you?',
    help: 'People who were hit once are more likely to be targeted again.',
    options: [
      { value: 'phished', label: 'I was tricked by a scam or a fake message', flags: ['incident.phishing'] },
      { value: 'simswap', label: 'Someone took over my phone number', hint: 'Called a SIM swap', flags: ['incident.simswap'] },
      { value: 'hacked', label: 'Someone got into one of my accounts', flags: ['incident.hack'] },
      { value: 'breach', label: 'A company I use had my data stolen or leaked', hint: 'Called a data breach', flags: ['incident.breach'] },
      { value: 'stolen', label: 'My phone, computer, or wallet was stolen', flags: ['incident.theft'] },
      { value: 'nothing', label: 'No, none of these', flags: ['incident.none'], exclusive: true },
    ],
  },
  {
    // Only a recent incident is an emergency. An old one still raises the
    // related risk, but it must not pin "Act right now" to the plan for years.
    // Saved plans from before this question have no answer, which reads as
    // "none of them were recent".
    id: 'incident_recent',
    section: 'about',
    type: 'multi',
    title: 'Which of these happened in the last 30 days?',
    help: 'Something recent gets urgent steps at the top of your plan. Older incidents still count toward your risks.',
    showIf: hasGuidedIncident,
    options: [
      { value: 'phished', label: 'I was tricked by a scam or a fake message', icon: 'hook', flags: ['recent.phishing'], showIf: (a) => pastIncident(a, 'phished') },
      { value: 'hacked', label: 'Someone got into one of my accounts', icon: 'unlock', flags: ['recent.hack'], showIf: (a) => pastIncident(a, 'hacked') },
      { value: 'stolen', label: 'My phone, computer, or wallet was stolen', icon: 'bag', flags: ['recent.theft'], showIf: (a) => pastIncident(a, 'stolen') },
      { value: 'none', label: 'None of them, it was longer ago', icon: 'calendar', flags: ['recent.none'], exclusive: true },
    ],
  },
  {
    id: 'family',
    section: 'about',
    type: 'single',
    title: 'If something happened to you, would someone else need to get to your money or accounts?',
    help: 'For example a partner, children, or other family.',
    options: [
      { value: 'no', label: 'No, only me', icon: 'user' },
      { value: 'yes', label: 'Yes, someone would', icon: 'users', flags: ['family.yes'] },
    ],
  },
  {
    id: 'travel',
    section: 'about',
    type: 'single',
    title: 'How often do you travel to another country?',
    help: 'Count every trip abroad, for work or holiday. Border checks and unknown Wi-Fi networks put your devices at more risk.',
    options: [
      { value: 'no', label: 'Never, or once or twice a year', icon: 'home' },
      { value: 'often', label: 'Three times a year or more', icon: 'plane', flags: ['travel.often'] },
    ],
  },
  {
    id: 'public_profile',
    section: 'about',
    type: 'single',
    title: 'Do other people know that you have crypto or a lot of money?',
    help: 'For example from posts online, a username people know, talks at events, or because you own a company.',
    options: [
      { value: 'no', label: 'No, I keep it to myself', icon: 'eyeOff', flags: ['public.no'] },
      { value: 'somewhat', label: 'A few people know', hint: 'Friends, family, the odd post online', icon: 'users', flags: ['public.somewhat'] },
      { value: 'yes', label: 'Yes, it is public', hint: 'I post about it or I am known for it', icon: 'megaphone', flags: ['public.yes'] },
    ],
  },
  {
    id: 'at_risk',
    section: 'about',
    type: 'single',
    title: 'Could your job or your activism make you a target?',
    help: 'For example journalists, activists, human-rights workers, and well-known executives.',
    options: [
      { value: 'no', label: 'No', icon: 'check' },
      { value: 'yes', label: 'Yes', icon: 'alert', flags: ['risk.profession'] },
    ],
  },

  // ── Money: what you hold shapes everything after this ──
  {
    id: 'money_accounts',
    section: 'about',
    type: 'multi',
    title: 'Which of these do you have?',
    help: 'Tick everything you have. The next questions depend on your answer.',
    options: [
      { value: 'bank', label: 'A bank or savings account', icon: 'bank', flags: ['money.bank'] },
      { value: 'broker', label: 'Investments: stocks, funds, ETFs', hint: 'In a trading app or with a broker', examples: BROKERS, icon: 'chart', flags: ['money.broker'] },
      { value: 'retirement', label: 'A retirement or pension account', hint: '401(k), IRA, workplace pension', icon: 'calendar', flags: ['money.retirement'] },
      { value: 'crypto', label: 'Crypto: Bitcoin, Ethereum, or other coins', hint: 'On an exchange, in an app, or on a device', examples: CRYPTO_PLACES, icon: 'coin', flags: ['money.crypto'] },
      { value: 'none', label: 'None of these', icon: 'minus', flags: ['money.none'], exclusive: true },
    ],
  },
  {
    id: 'invest_size',
    section: 'about',
    type: 'single',
    title: 'Roughly how much is in your bank and investment accounts together?',
    help: 'Do not count crypto, we ask about that later. A rough guess is fine. Only you can see this.',
    showIf: hasBankOrBroker,
    options: [
      { value: 'small', label: 'Under $10,000', icon: 'coin', flags: ['invest.small'] },
      { value: 'medium', label: '$10,000 to $100,000', icon: 'coins', flags: ['invest.medium'] },
      { value: 'large', label: 'Over $100,000', icon: 'gem', flags: ['invest.large'] },
    ],
  },
  {
    id: 'money_mfa',
    section: 'setup',
    type: 'multi',
    title: 'What do you need to log in to your most important money account, besides the password?',
    help: 'Think of the bank or investment account you would least want to lose. Tick everything you use.',
    showIf: hasBankOrBroker,
    options: [
      { value: 'none', label: 'Nothing else, just the password', icon: 'unlock', flags: ['moneymfa.none'], exclusive: true },
      { value: 'sms', label: 'A code sent by text message (SMS)', icon: 'message', flags: ['moneymfa.sms'] },
      { value: 'app', label: 'A code from an app on my phone', hint: 'Called an authenticator app, or a code from my bank\'s own app', examples: AUTHENTICATOR_APPS, icon: 'smartphone', flags: ['moneymfa.app'] },
      { value: 'push', label: 'I confirm the login in my bank\'s app', hint: 'A pop-up asks "Is this you?"', icon: 'bell', flags: ['moneymfa.app'] },
      { value: 'key', label: 'My fingerprint, my face, or a security key', hint: 'Called a passkey: Face ID, Windows Hello, YubiKey…', examples: PASSKEYS_AND_KEYS, icon: 'key', flags: ['moneymfa.key'] },
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['moneymfa.unsure'], exclusive: true },
    ],
  },
  {
    id: 'money_alerts',
    section: 'setup',
    type: 'single',
    title: 'Do you get a message right away when money leaves your account?',
    help: 'A notification, text, or email for every payment, transfer, or new login.',
    showIf: hasAnyMoneyAccount,
    options: [
      { value: 'yes', label: 'Yes', icon: 'bell', flags: ['alerts.yes'] },
      { value: 'no', label: 'No', icon: 'bellOff', flags: ['alerts.no'] },
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['alerts.unsure'] },
    ],
  },

  // ── Worries ────────────────────────────────────────────────
  {
    id: 'worries',
    section: 'worries',
    type: 'multi',
    title: 'What worries you most?',
    help: 'Tick everything that worries you, or "Not sure". We compare your worries with what really happens to people.',
    options: [
      { value: 'scams', label: 'Scams and fake support calls', icon: 'hook', flags: ['worry.phishing'] },
      { value: 'hackers', label: 'Someone breaking into my accounts', icon: 'unlock', flags: ['worry.hacking'] },
      { value: 'banktakeover', label: 'Someone emptying my bank or investment account', icon: 'bank', flags: ['worry.banktakeover'], showIf: (a) => legacyMoney(a) || hasBankOrBroker(a) },
      { value: 'investscam', label: 'Fake investments and fake advisors', icon: 'banknote', flags: ['worry.investscam'] },
      { value: 'identity', label: 'Someone pretending to be me', hint: 'Identity theft', icon: 'id', flags: ['worry.identity'] },
      { value: 'simswap', label: 'Someone taking over my phone number', hint: 'SIM swap', icon: 'smartphone', flags: ['worry.simswap'] },
      { value: 'malware', label: 'A virus on my phone or computer', icon: 'bug', flags: ['worry.malware'] },
      { value: 'theft', label: 'My devices or backups being stolen', icon: 'bag', flags: ['worry.theft'] },
      { value: 'violence', label: 'Being threatened or robbed in person', icon: 'alert', flags: ['worry.coercion'] },
      { value: 'losing', label: 'Locking myself out of my accounts or crypto', icon: 'lock', flags: ['worry.loss'] },
      { value: 'dataloss', label: 'Losing my photos and files', icon: 'image', flags: ['worry.dataloss'] },
      { value: 'vendor', label: 'The company behind my crypto wallet failing', icon: 'building', flags: ['worry.vendor'], showIf: (a) => legacyMoney(a) || moneyValues(a).includes('crypto') },
      { value: 'privacy', label: 'People finding out what I own', icon: 'eye', flags: ['worry.privacy'] },
      { value: 'unsure', label: 'Not sure, show me what matters', icon: 'help', flags: ['worry.unsure'] },
    ],
  },

  // ── Crypto: only shown to holders, most advanced last ──────
  {
    id: 'crypto_holdings',
    section: 'setup',
    type: 'single',
    title: 'Roughly how much crypto do you have?',
    help: 'A rough guess is fine. Only you can see this.',
    showIf: cryptoSelected,
    // Everything after this branches on the amount, so it cannot be skipped:
    // a skipped answer used to drop the whole crypto part of the plan.
    required: true,
    options: [
      // Only offered on the legacy path, where "Which of these do you have?"
      // was never asked. Someone who just ticked "Crypto" is not shown "None".
      { value: 'none', label: 'None', icon: 'minus', flags: ['crypto.none'], showIf: (a) => !moneyValues(a).includes('crypto') },
      { value: 'small', label: 'Under $1,000', hint: 'Pocket money', icon: 'coin', flags: ['crypto.small'] },
      { value: 'medium', label: '$1,000 to $50,000', hint: 'Meaningful savings', icon: 'coins', flags: ['crypto.medium'] },
      { value: 'large', label: 'Over $50,000', hint: 'Life-changing money', icon: 'gem', flags: ['crypto.large'] },
    ],
  },
  {
    // The three places are very different risks, so the rest of the crypto
    // questions and the plan branch on this. 'cold' also sets hww.yes, the
    // flag the older content keys on.
    id: 'crypto_where',
    section: 'setup',
    type: 'multi',
    title: 'Where is your crypto?',
    help: 'Tick every place you use. On an exchange, a company holds your crypto for you. In a wallet app or on a hardware wallet, you hold it yourself.',
    showIf: cryptoHolder,
    options: [
      { value: 'exchange', label: 'With a company, on an exchange or trading app', hint: 'I log in with email and password: Coinbase, Binance, Kraken…', examples: EXCHANGES, icon: 'building', flags: ['custody.exchange'] },
      { value: 'hot', label: 'In a wallet app on my phone or computer', hint: 'Called a hot wallet: MetaMask, Trust Wallet, Phantom…', examples: WALLET_APPS, icon: 'smartphone', flags: ['custody.hot'] },
      { value: 'cold', label: 'On a hardware wallet', hint: 'A small separate device, called a cold wallet: Trezor, Ledger…', examples: HARDWARE_WALLETS, icon: 'usb', flags: ['custody.cold', 'hww.yes'] },
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['custody.unsure'], exclusive: true },
    ],
  },
  {
    id: 'backup',
    section: 'setup',
    type: 'multi',
    title: 'Where do you keep your recovery words?',
    help: 'Recovery words are the 12 to 24 words your wallet showed you when you set it up (also called a seed phrase). With them you get your crypto back if your phone or device is lost. Tick every place where a copy exists.',
    showIf: holdsOwnKeys,
    options: [
      { value: 'paper-one', label: 'On one piece of paper', icon: 'note', flags: ['backup.single-paper'] },
      { value: 'multi', label: 'More than one copy, in different places', icon: 'copy', flags: ['backup.multi'] },
      { value: 'metal', label: 'Stamped or engraved in metal', hint: 'A steel plate or capsule', examples: METAL_BACKUPS, icon: 'shield', flags: ['backup.metal'] },
      { value: 'digital', label: 'As a photo or screenshot', hint: 'On my phone or computer', icon: 'camera', flags: ['backup.digital'] },
      { value: 'cloud', label: 'In online storage, a notes app, or an email', hint: 'iCloud, Google Drive, Dropbox, Notes…', examples: ONLINE_STORAGE, icon: 'cloud', flags: ['backup.digital'] },
      { value: 'pm', label: 'In my password manager', hint: 'Bitwarden, 1Password…', examples: PASSWORD_MANAGERS, icon: 'lock', flags: ['backup.digital'] },
      { value: 'none', label: 'Nowhere, I have no copy', icon: 'ban', flags: ['backup.none'], exclusive: true },
      // Not knowing where the words are is, in practice, having no backup.
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['backup.none'], exclusive: true },
    ],
  },
  {
    id: 'seed_handling',
    section: 'setup',
    type: 'single',
    title: 'Have you ever typed your recovery words into a phone, computer, or website?',
    help: 'Recovery words are the 12 to 24 words from when you set up your wallet. Anyone who sees them can take your crypto, so they should never be typed, photographed, or sent anywhere.',
    showIf: holdsOwnKeys,
    options: [
      { value: 'never', label: 'No, never', icon: 'shield', flags: ['seed.never'] },
      { value: 'typed', label: 'Yes, at least once', icon: 'alert', flags: ['seed.typed'] },
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['seed.unsure'] },
    ],
  },
  {
    // Where the words went decides everything: typing them into the wallet app
    // they belong to is how those apps work, typing them anywhere else is not.
    id: 'seed_where',
    section: 'setup',
    type: 'multi',
    title: 'Where did you type them?',
    help: 'Tick every place that fits. If you are not sure you ever typed them, tick where it could have happened. Setting up a wallet app with its own words is normal. Anywhere else is not.',
    showIf: (a) => holdsOwnKeys(a) && typedOrUnsure(a),
    options: [
      { value: 'hot-app', label: 'Into the wallet app those words belong to', hint: 'To set up or restore an app wallet: MetaMask, Trust Wallet, Phantom…', examples: WALLET_APPS, icon: 'smartphone', flags: ['seedtyped.hotapp'] },
      { value: 'hw-device', label: 'My hardware wallet\'s words, into a phone or computer', hint: 'For example to "import" or "sync" it in an app', icon: 'laptop', flags: ['seedtyped.hwdevice'], showIf: (a) => whereValues(a).length === 0 || whereValues(a).includes('cold') },
      { value: 'site', label: 'Into a website, a form, or a chat', hint: 'Also a "support" chat, an email, or a pop-up', icon: 'globe', flags: ['seedtyped.exposed'] },
      { value: 'shared', label: 'I gave or sent them to someone', hint: 'Also to "support staff" or a helper', icon: 'users', flags: ['seedtyped.exposed'] },
      { value: 'unsure', label: 'Not sure', icon: 'help', flags: ['seedtyped.unsure'], exclusive: true },
    ],
  },
  {
    id: 'verify',
    section: 'setup',
    type: 'single',
    title: 'Before you send crypto, where do you check the address?',
    help: 'The address is the long code that says where your crypto goes. A virus can swap it on your screen without you noticing.',
    showIf: holdsOwnKeys,
    options: [
      { value: 'device', label: 'On the screen of my hardware wallet', icon: 'shield', flags: ['verify.device'] },
      { value: 'computer', label: 'On my phone or computer screen', icon: 'laptop', flags: ['verify.computer'] },
      { value: 'skip', label: 'I don\'t really check it', icon: 'eyeOff', flags: ['verify.computer'] },
      { value: 'na', label: 'I never send crypto', icon: 'minus', flags: ['verify.na'] },
    ],
  },
  {
    id: 'passphrase',
    section: 'setup',
    type: 'single',
    title: 'Did you add a passphrase to your hardware wallet?',
    help: 'A passphrase is one extra secret word that you choose yourself, on top of your recovery words (sometimes called the "25th word"). It is not your PIN.',
    showIf: mayUseHardwareWallet,
    options: [
      { value: 'yes', label: 'Yes', icon: 'key', flags: ['passphrase.yes'] },
      { value: 'no', label: 'No', icon: 'minus', flags: ['passphrase.no'] },
      { value: 'unknown', label: 'I don\'t know what that is', icon: 'help', flags: ['passphrase.unknown'] },
    ],
  },
]
