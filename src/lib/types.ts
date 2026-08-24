export type Flags = Set<string>

export interface Option {
  value: string
  label: string
  hint?: string
  emoji?: string
  flags?: string[]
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
}

export interface Rec {
  id: string
  title: string
  category: 'accounts' | 'devices' | 'crypto' | 'opsec'
  threats: string[]
  effort: 1 | 2 | 3
  reduction: number
  time: string
  why: string
  steps: string[]
  subtasks?: string[]
  tools?: ToolLink[]
  warning?: string
  foundation?: boolean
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

export interface PlanResult {
  tier: 0 | 1 | 2
  tierName: string
  tierSummary: string
  personas: string[]
  threats: ScoredThreat[]
  actions: PlannedAction[]
}
