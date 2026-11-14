export type Flags = Set<string>

export interface Option {
  value: string
  label: string
  hint?: string
  emoji?: string
  /** Product names a newcomer may know this answer by ("Aegis", "YubiKey").
   *  Shown behind a "More examples" toggle. Proper names only, so they are
   *  the same in every language and need no translation. */
  examples?: string[]
  flags?: string[]
  /** A "none of these" style answer. It clears every other pick, and picking
   *  anything else clears it, so the answers cannot contradict each other. */
  exclusive?: boolean
}

export interface Question {
  id: string
  section: 'about' | 'worries' | 'setup'
  type: 'single' | 'multi'
  title: string
  help?: string
  options: Option[]
  showIf?: (answers: Answers) => boolean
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
  /** Ids of tasks that should be done first. Ignored for requirements that
   *  are not in the user's own plan. Buckets still promise duration, so a
   *  requirement in a later bucket surfaces as a "do X first" hint instead
   *  of reordering across buckets. */
  requires?: string[]
  show?: (f: Flags) => boolean
  hide?: (f: Flags) => boolean
  minTier?: 0 | 1 | 2
}

export type ActionBadge = 'do-first' | 'best-value' | 'biggest-shield' | 'easiest'

export interface PlannedAction extends Rec {
  milestone: MilestoneId
  points: number
  badges: ActionBadge[]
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

export interface PlanResult {
  tier: 0 | 1 | 2
  tierName: string
  tierSummary: string
  personas: string[]
  threats: ScoredThreat[]
  actions: PlannedAction[]
  worries: WorryCheck[]
}
