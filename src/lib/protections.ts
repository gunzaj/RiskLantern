import { bigCrypto, isCrypto, selfCustody } from '../content/recommendations'
import { litShare, visualLit } from './lantern'
import type { Flags, ProtectionId, ProtectionState } from './types'

// The habits that count as "already in place". A careful user starts with a
// partly lit lantern instead of at zero, and each habit lowers the risks it
// protects against. Only a clear "yes" counts: "not sure", a partial answer
// and a skipped question do not. Passphrases are left out on purpose, so that
// not using one never looks like a failure.
interface Protection {
  id: ProtectionId
  applies: (f: Flags) => boolean
  inPlace: (f: Flags) => boolean
  threats: string[]
  /** The plan task that puts this protection in place. */
  recId?: string
}

const hasMoneyLogin = (f: Flags) => f.has('money.bank') || f.has('money.broker') || f.has('money.retirement')
const hasMoneyAccount = (f: Flags) => hasMoneyLogin(f) || f.has('money.crypto')

export const PROTECTIONS: Protection[] = [
  {
    id: 'pm',
    applies: () => true,
    inPlace: (f) => f.has('pm.all'),
    threats: ['password-reuse', 'phishing'],
    recId: 'password-manager',
  },
  {
    id: 'email-2fa',
    applies: () => true,
    inPlace: (f) => f.has('mfa.app') || f.has('mfa.key'),
    threats: ['phishing', 'password-reuse', 'sim-swap'],
    recId: 'mfa-email',
  },
  {
    id: 'no-sms',
    applies: () => true,
    // Every question that could reveal a text-message code has to say "no",
    // and the email has to have a second lock that is not a text message. An
    // email with a password alone sends no codes, but that is not a protection.
    inPlace: (f) =>
      f.has('sms.no') &&
      !f.has('mfa.sms') &&
      !f.has('mfa.unsure') &&
      !f.has('moneymfa.sms') &&
      !f.has('moneymfa.unsure') &&
      (f.has('mfa.app') || f.has('mfa.key')),
    threats: ['sim-swap'],
    recId: 'kill-sms-2fa',
  },
  {
    id: 'updates',
    applies: () => true,
    inPlace: (f) => f.has('updates.on'),
    threats: ['malware'],
    recId: 'updates-on',
  },
  {
    id: 'device-backup',
    applies: () => true,
    inPlace: (f) => f.has('devicebackup.yes'),
    threats: ['data-loss'],
    recId: 'device-backup',
  },
  {
    id: 'money-2fa',
    applies: hasMoneyLogin,
    inPlace: (f) => f.has('moneymfa.app') || f.has('moneymfa.key'),
    threats: ['money-takeover', 'sim-swap'],
    recId: 'money-mfa',
  },
  {
    id: 'alerts',
    applies: hasMoneyAccount,
    inPlace: (f) => f.has('alerts.yes'),
    threats: ['money-takeover', 'investment-scams'],
    recId: 'money-alerts',
  },
  {
    id: 'hardware-wallet',
    applies: (f) => isCrypto(f) && bigCrypto(f),
    inPlace: (f) => f.has('hww.yes'),
    threats: ['remote-key-theft', 'malware'],
    recId: 'get-hww',
  },
  {
    id: 'offline-backup',
    applies: selfCustody,
    inPlace: (f) => (f.has('backup.multi') || f.has('backup.metal')) && !f.has('backup.digital') && !f.has('backup.none'),
    threats: ['loss'],
    recId: 'backup-fix',
  },
  {
    id: 'never-typed',
    applies: selfCustody,
    inPlace: (f) => f.has('seed.never'),
    threats: ['remote-key-theft', 'phishing'],
  },
  {
    id: 'verify-device',
    applies: (f) => selfCustody(f) && f.has('hww.yes') && !f.has('verify.na'),
    inPlace: (f) => f.has('verify.device'),
    threats: ['malware'],
    recId: 'verify-device-screen',
  },
]

/** The protections that apply to this user. A habit counts once: one that was
 *  built by finishing a task in the plan stays a finished task, and is not
 *  also counted as an existing protection. */
export function protectionStates(f: Flags, finishedInPlan: ReadonlySet<string> = new Set()): ProtectionState[] {
  return PROTECTIONS.filter((p) => p.applies(f)).map((p) => ({
    id: p.id,
    inPlace: p.inPlace(f) && !(p.recId !== undefined && finishedInPlan.has(p.recId)),
    threats: p.threats,
    recId: p.recId,
  }))
}

/** How lit the lantern is before any task is done: existing habits light up to
 *  40% of it. The rest fills as plan tasks are finished. */
export const START_GLOW_MAX = 0.4

export function startGlow(protections: ProtectionState[]): number {
  if (protections.length === 0) return 0
  return (START_GLOW_MAX * protections.filter((p) => p.inPlace).length) / protections.length
}

/** Lantern brightness, 0..1: the starting glow from habits, and on top of it
 *  the light earned by plan points. A finished plan always reaches a full
 *  lantern, whatever it started at. */
export function lanternLit(protections: ProtectionState[], earned: number, max: number): number {
  const start = startGlow(protections)
  return start + (1 - start) * visualLit(litShare(earned, max))
}
