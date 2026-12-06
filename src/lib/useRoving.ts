import type { KeyboardEvent } from 'react'

/** Arrow-key handler for a group of options that share one tab stop.
 *
 *  Only the option marked `tabindex="0"` is in the Tab order; arrows, Home and
 *  End move focus (not the selection) between the group's `[data-roving]`
 *  elements and hand the tab stop to the one that gets focus. Picking still
 *  takes Space or Enter, because a pick can move the page on. */
export function onRovingKeys(e: KeyboardEvent<HTMLElement>): void {
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>('[data-roving]')]
  const at = items.indexOf(document.activeElement as HTMLElement)
  if (at === -1) return
  let to = -1
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') to = (at + 1) % items.length
  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') to = (at - 1 + items.length) % items.length
  else if (e.key === 'Home') to = 0
  else if (e.key === 'End') to = items.length - 1
  if (to === -1) return
  e.preventDefault()
  items.forEach((el, i) => (el.tabIndex = i === to ? 0 : -1))
  items[to].focus()
}

/** Which option holds the group's tab stop before the user has moved in it:
 *  the first selected one, or the first option. */
export function rovingStart(selected: boolean[]): number {
  const i = selected.indexOf(true)
  return i === -1 ? 0 : i
}
