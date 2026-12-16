import { useEffect, useRef, type RefObject } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"]), input, select, textarea'

function focusable(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (el) => !el.closest('[inert]') && el.getClientRects().length > 0,
  )
}

// Open layers in the order they opened, so Esc and Tab only act on the
// topmost one. A quick explainer opened inside the task sheet therefore
// closes itself without closing the sheet underneath.
const layers: symbol[] = []

/** Keyboard behaviour shared by every layer that opens over the page.
 *  - Esc closes it.
 *  - When closed, focus goes back to whatever opened it.
 *  - `modal` also moves focus in, keeps Tab inside and stops the page scrolling.
 *  The caller passes a fresh onClose on every render; it is read through a ref
 *  so the effect only re-runs when the layer opens or closes. */
export function useDialog(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  onClose: () => void,
  {
    modal = true,
    initialFocus,
    returnFocus,
  }: {
    modal?: boolean
    initialFocus?: RefObject<HTMLElement | null>
    /** Where focus should go on close. Without it (or when it finds nothing),
     *  focus goes back to whatever had it when the layer opened. */
    returnFocus?: () => HTMLElement | null
  } = {},
): void {
  const returnRef = useRef(returnFocus)
  useEffect(() => {
    returnRef.current = returnFocus
  })
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })
  const layer = useRef<symbol>(Symbol())

  useEffect(() => {
    if (!open) return
    const root = ref.current
    const mine = layer.current
    layers.push(mine)
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    if (modal) {
      document.body.style.overflow = 'hidden'
      ;(initialFocus?.current ?? root)?.focus({ preventScroll: true })
    }
    const onKey = (e: KeyboardEvent) => {
      if (layers[layers.length - 1] !== mine) return
      if (e.key === 'Escape') {
        if (e.defaultPrevented) return
        // The topmost layer handles Esc; anything under it stays open.
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (!modal || e.key !== 'Tab' || !root) return
      const els = focusable(root)
      if (els.length === 0) {
        e.preventDefault()
        return
      }
      const first = els[0]
      const last = els[els.length - 1]
      const active = document.activeElement
      if (!root.contains(active)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && (active === first || active === root)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      const at = layers.lastIndexOf(mine)
      if (at >= 0) layers.splice(at, 1)
      if (modal) document.body.style.overflow = prevOverflow
      // Only pull focus back if it is still inside the layer (or lost): if the
      // user clicked somewhere else on the page, leave it where they put it.
      const active = document.activeElement
      if (active && active !== document.body && !root?.contains(active)) return
      const target = returnRef.current?.() ?? (opener?.isConnected ? opener : null)
      target?.focus({ preventScroll: true })
    }
  }, [open, modal, ref, initialFocus])
}
