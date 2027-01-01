import { useSyncExternalStore } from 'react'

export type MotionMode = 'full' | 'subtle' | 'reduced'

const KEY = 'risklantern.motion'
const listeners = new Set<() => void>()

function systemPrefersReduced(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

function readStored(): MotionMode {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === 'full' || raw === 'subtle' || raw === 'reduced') return raw
  } catch {
    // ignore storage errors
  }
  return systemPrefersReduced() ? 'reduced' : 'full'
}

let currentMode: MotionMode = readStored()

function applyMode(mode: MotionMode) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-motion', mode)
}

export function initMotionMode() {
  currentMode = readStored()
  applyMode(currentMode)
}

export function getMotionMode(): MotionMode {
  return currentMode
}

export function setMotionMode(mode: MotionMode) {
  currentMode = mode
  applyMode(mode)
  try {
    localStorage.setItem(KEY, mode)
  } catch {
    // ignore storage errors
  }
  listeners.forEach((fn) => fn())
}

export function motionFactor(mode: MotionMode = currentMode): number {
  if (mode === 'full') return 1
  if (mode === 'subtle') return 0.4
  return 0
}

export function isReducedMotion(mode: MotionMode = currentMode): boolean {
  return mode === 'reduced'
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export function useMotionMode(): MotionMode {
  return useSyncExternalStore(subscribe, getMotionMode, () => 'full')
}
