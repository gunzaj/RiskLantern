import { useSyncExternalStore } from 'react'

// One toast at a time, shown by <Toaster> in App. Lives outside React so any
// handler can raise one. A toast with an action (Undo) stays long enough to
// reach by keyboard: see Toaster for the timing and focus rules.
export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastItem {
  id: number
  message: string
  action?: ToastAction
  /** Milliseconds on screen, not counting time spent hovered or focused. */
  duration: number
}

const DEFAULT_MS = 4000
/** Anything that can be undone stays at least this long. */
const ACTION_MS = 8000

let current: ToastItem | null = null
let nextId = 1
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((l) => l())
}

export function toast(message: string, options: { action?: ToastAction; duration?: number } = {}): number {
  const id = nextId++
  current = {
    id,
    message,
    action: options.action,
    duration: options.duration ?? (options.action ? ACTION_MS : DEFAULT_MS),
  }
  emit()
  return id
}

/** Hide the toast. With an id, only if that toast is still the one showing. */
export function dismissToast(id?: number): void {
  if (!current || (id !== undefined && current.id !== id)) return
  current = null
  emit()
}

export function currentToast(): ToastItem | null {
  return current
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useToast(): ToastItem | null {
  return useSyncExternalStore(subscribe, currentToast, currentToast)
}
