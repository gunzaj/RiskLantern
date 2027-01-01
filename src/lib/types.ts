import type { IconName } from '../components/Icon'

export type Flags = Set<string>

export interface Option {
  value: string
  label: string
  hint?: string
  /** Name of the stroke icon shown beside the answer. */
  icon?: IconName
  /** Product names a newcomer may know this answer by ("Aegis", "YubiKey").
   *  Shown behind a "More examples" toggle. Proper names only, so they are
   *  the same in every language and need no translation. */
  examples?: string[]
  flags?: string[]
  /** A "none of these" style answer. It clears every other pick, and picking
   *  anything else clears it, so the answers cannot contradict each other. */
  exclusive?: boolean
  /** Hide this answer when it would contradict an earlier one. The value stays
   *  valid in saved answers; it is only left out of what the user is shown. */
  showIf?: (answers: Answers) => boolean
}

export interface Question {
  id: string
  section: 'about' | 'worries' | 'setup'
  type: 'single' | 'multi'
  title: string
  help?: string
  options: Option[]
  showIf?: (answers: Answers) => boolean
  /** A single-choice question that cannot be skipped, because later questions
   *  and the plan branch on it. */
  required?: boolean
}

export type Answers = Record<string, string[]>

export interface Threat {
  id: string
  name: string
  blurb: string
  likelihood: (f: Flags) => number
  impact: (f: Flags) => number
}

export type MilestoneId = 'today' | 'week' | 'later'

export interface ToolLink {
  name: string
  url: string
  /** One plain-language line on why this tool is on the list. */
  note?: string
  /** Short facts shown as chips: "Free", "Open source", "iPhone", ... */
  tags?: string[]
  /** The tool we would suggest a complete beginner starts with. At most one per task. */
  pick?: boolean
}

/** A tool that needs no download (iCloud backup, Time Machine, ...). Shown like
 *  a ToolLink but with no URL, so it never goes through linkify. */
export interface BuiltInOption {
  name: string
  note?: string
  tags?: string[]
}

/** A beginner question with a plain-language answer, shown collapsed. */
export interface Explainer {
  q: string
  a: string
}

export interface Rec {
  id: string
  title: string
  category: 'accounts' | 'devices' | 'crypto' | 'money' | 'opsec'
  threats: string[]
  effort: 1 | 2 | 3
  reduction: number
  time: string
  /** Numeric duration in minutes. `time` is the human label; this is what the
   *  plan sorts and buckets on, so "Do today" really means short work. */
  minutes: number
  why: string
  steps: string[]
  subtasks?: string[]
  tools?: ToolLink[]
  /** Heading for the tools block when "Tools" is wrong, e.g. "Authenticator apps". */
  toolsTitle?: string
  /** Options that ship with the device, for tasks where the answer is "use what you have". */
  builtIn?: BuiltInOption[]
  /** What to have ready before starting ("Your phone and a pen"). */
  need?: string
  /** Plain-language answers to what a newcomer is likely to wonder. */
  learn?: Explainer[]
  /** Checklist for judging a tool you were not given, shown under the tools. */
  lookFor?: string[]
  warning?: string
  foundation?: boolean
  /** Ids of tasks that should be done first. Ignored for requirements the
   *  user already meets (they are filtered out of the plan). A task never sits
   *  in an earlier bucket than something it requires. */
  requires?: string[]
  show?: (f: Flags) => boolean
  hide?: (f: Flags) => boolean
  minTier?: 0 | 1 | 2
  urgent?: boolean
  is2026?: boolean
  /** A dangerous answer makes this task mandatory: it is placed in the plan
   *  before ranking starts and can never be pushed out by the task limit. */
  mandatory?: (f: Flags) => boolean
  /** The habit this task builds, and the answers that report it. Used so that
   *  updating an answer to match a finished task never costs points. */
  habit?: RecHabit
}

export interface RecHabit {
  /** Questions whose answers say whether the habit is in place. */
  questions: string[]
  inPlace: (f: Flags) => boolean
  /** What the plan keeps working from when the answers were updated to match
   *  a finished task. Default: the earlier answers to `questions`. */
  revert?: (next: Answers, basis: Answers) => Answers
}

export type ActionBadge = 'do-first' | 'best-value' | 'biggest-shield' | 'easiest'

export interface PlannedAction extends Rec {
  milestone: MilestoneId
  points: number
  badges: ActionBadge[]
  /** Placed by a dangerous answer, not by ranking. */
  isRequired?: boolean
  /** An extra step beyond the plan: optional, and worth no points. */
  optional?: boolean
  /** Ids of longer tasks this one waits for, when that is why it sits under "Later". */
  waitsFor?: string[]
}

export interface ScoredThreat {
  threat: Threat
  likelihood: number
  impact: number
  score: number
}

/** One worry the user picked, checked against what the numbers actually say.
 *  This is what turns "what keeps you up at night?" from a question we silently
 *  discarded into the most useful part of the plan. */
export interface WorryCheck {
  worryId: string
  label: string
  threatId: string
  threatName: string
  /** 1-based position in the ranked threat list. */
  rank: number
  total: number
  /** 'high' = genuinely one of your biggest risks; 'mid' = real but not top;
   *  'low' = lower than most people expect. */
  verdict: 'high' | 'mid' | 'low'
}

/** A task named on the plan page without being part of the plan. */
export interface PlanNote {
  id: string
  title: string
}

/** needs-work: no habit in place and no linked task done.
 *  partly: a habit or a finished task protects, with steps remaining.
 *  covered: every recommended step is in place.
 *  no-step: nothing on the list fits this user for this risk. */
export type ThreatStatus = 'needs-work' | 'partly' | 'covered' | 'no-step'

export type ProtectionId =
  | 'pm'
  | 'email-2fa'
  | 'no-sms'
  | 'updates'
  | 'device-backup'
  | 'money-2fa'
  | 'alerts'
  | 'hardware-wallet'
  | 'offline-backup'
  | 'never-typed'
  | 'verify-device'

/** One of the counted protections, as it applies to this user. */
export interface ProtectionState {
  id: ProtectionId
  inPlace: boolean
  threats: string[]
  /** The plan task that puts it in place, when there is one. */
  recId?: string
}

export type SkipAdviceId = 'antivirus' | 'vpn' | 'rotate'

/** The opening line of the plan: the user's worry set against the real ranking. */
export interface Reveal {
  kind: 'top' | 'match' | 'differs'
  risk: string
  worry?: string
  rank?: number
  total?: number
}

export interface PlanResult {
  tier: 0 | 1 | 2
  tierName: string
  tierSummary: string
  personas: string[]
  threats: ScoredThreat[]
  actions: PlannedAction[]
  urgentActions: PlannedAction[]
  worries: WorryCheck[]
  /** Tasks left out because the answers show the user already does them. */
  covered: PlanNote[]
  /** Tasks that apply in principle but are not needed at this risk level. */
  skipped: PlanNote[]
  /** How many optional steps exist beyond the plan. */
  moreCount: number
  /** Optional steps beyond the plan, best first. Worth no points. */
  extras: PlannedAction[]
  /** The counted protections that apply to this user. */
  protections: ProtectionState[]
  /** Common advice this user can skip. */
  skipAdvice: SkipAdviceId[]
  reveal: Reveal
  /** Recovery words were typed (or maybe typed) and we never asked where. */
  seedFollowUp: boolean
  /** Top risks with no task in the plan: why there is none. */
  noStep: Record<string, 'level' | 'none'>
}
