import type { IconName } from '../components/Icon'

// One picture per risk, so the ranked list can be scanned before it is read.
export const THREAT_ICON: Record<string, IconName> = {
  phishing: 'hook',
  'password-reuse': 'key',
  'sim-swap': 'smartphone',
  'money-takeover': 'bank',
  'investment-scams': 'banknote',
  'identity-theft': 'id',
  'data-loss': 'image',
  malware: 'bug',
  'remote-key-theft': 'unlock',
  'physical-theft': 'bag',
  coercion: 'alert',
  loss: 'lock',
  'supply-chain': 'building',
  targeting: 'eye',
}
