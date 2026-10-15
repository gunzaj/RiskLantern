import type { Answers } from '../lib/types'

// A representative plan for the "see a sample" preview: an investor with a
// bank account and a brokerage, middling hygiene, worried about the right
// things. Exercises money threats, money recommendations, and everyday
// basics in one plan.
export const DEMO_ANSWERS: Answers = {
  pm: ['some'],
  email_mfa: ['app'],
  sms_money: ['no'],
  updates: ['yes'],
  device_backup: ['partial'],
  past_incidents: ['breach'],
  family: ['yes'],
  travel: ['no'],
  public_profile: ['no'],
  at_risk: ['no'],
  money_accounts: ['bank', 'broker'],
  invest_size: ['medium'],
  money_mfa: ['sms'],
  money_alerts: ['no'],
  worries: ['banktakeover', 'dataloss'],
  crypto_holdings: ['none'],
}
