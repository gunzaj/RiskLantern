import type { IconName } from '../components/Icon'
import { LEARN_TOPICS, type LearnCategory, type LearnTopic } from '../content/learn'

export { LEARN_TOPICS, LEARN_CATEGORIES, type LearnCategory, type LearnTopic } from '../content/learn'

export const CATEGORY_ICON: Record<LearnCategory, IconName> = {
  accounts: 'key',
  devices: 'smartphone',
  money: 'banknote',
  crypto: 'coins',
  opsec: 'eyeOff',
}

/** Lowercase and strip accents, so "sim swap" and "SIM-Swap" match alike. */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

/** Rough read time from the topic's own words. Rounded up, at least one minute. */
export function readMinutes(topic: LearnTopic): number {
  const parts: string[] = [
    topic.name,
    topic.oneLine,
    topic.lead,
    ...topic.simple,
    topic.analogy ?? '',
    ...topic.how,
    ...(topic.helps ?? []),
    ...(topic.doesnt ?? []),
    ...topic.words.flatMap((w) => [w.term, w.def]),
    ...(topic.tools ?? []).map((x) => x.note ?? ''),
  ]
  const words = parts.join(' ').trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 180))
}

/** Does a query match the title, summary, body or a glossary term? */
export function matchesTopic(topic: LearnTopic, query: string): boolean {
  const q = normalize(query.trim())
  if (!q) return true
  const hay = [
    topic.name,
    topic.oneLine,
    topic.lead,
    ...topic.simple,
    topic.analogy ?? '',
    ...topic.how,
    ...topic.words.map((w) => w.term),
  ]
    .map(normalize)
    .join('\n')
  return q.split(/\s+/).every((word) => hay.includes(word))
}

export function filterTopics(
  topics: LearnTopic[],
  query: string,
  category: LearnCategory | 'all',
): LearnTopic[] {
  return topics.filter(
    (topic) => (category === 'all' || topic.category === category) && matchesTopic(topic, query),
  )
}

export function topicById(id: string, topics: LearnTopic[] = LEARN_TOPICS): LearnTopic | undefined {
  return topics.find((topic) => topic.id === id)
}

/** Plan tasks that a topic explains. */
const BY_ACTION: Map<string, LearnTopic[]> = new Map()
for (const topic of LEARN_TOPICS) {
  for (const action of topic.actions ?? []) {
    const list = BY_ACTION.get(action)
    if (list) list.push(topic)
    else BY_ACTION.set(action, [topic])
  }
}

export function topicsForAction(actionId: string, topics: LearnTopic[] = LEARN_TOPICS): LearnTopic[] {
  const ids = new Set(BY_ACTION.get(actionId)?.map((topic) => topic.id) ?? [])
  return topics.filter((topic) => ids.has(topic.id))
}

/** Topic ids that come up in the given plan task ids (for the "In your plan" tag). */
export function topicIdsInPlan(actionIds: Iterable<string>): Set<string> {
  const ids = new Set<string>()
  for (const actionId of actionIds) {
    for (const topic of BY_ACTION.get(actionId) ?? []) ids.add(topic.id)
  }
  return ids
}

/** Related topics that exist, in the order written on the topic. */
export function relatedTopics(topic: LearnTopic, topics: LearnTopic[] = LEARN_TOPICS): LearnTopic[] {
  const ids = new Set(topic.related ?? [])
  return topics.filter((t) => ids.has(t.id) && t.id !== topic.id)
}
