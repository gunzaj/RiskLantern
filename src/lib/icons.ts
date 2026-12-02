import type { Rec } from './types'

// One picture per kind of task and per risk, so a list can be scanned before
// it is read. Emoji, like the answers in the assessment: no icon set to ship.
export const CATEGORY_ICON: Record<Rec['category'], string> = {
  accounts: '🔑',
  devices: '📱',
  money: '🏦',
  crypto: '🪙',
  opsec: '🕶️',
}

export const THREAT_ICON: Record<string, string> = {
  phishing: '🎣',
  'password-reuse': '🔑',
  'sim-swap': '📱',
  'money-takeover': '🏦',
  'investment-scams': '💸',
  'identity-theft': '🪪',
  'data-loss': '🖼️',
  malware: '🐛',
  'remote-key-theft': '🗝️',
  'physical-theft': '🎒',
  coercion: '⚠️',
  loss: '🚪',
  'supply-chain': '🏭',
  targeting: '👀',
}
