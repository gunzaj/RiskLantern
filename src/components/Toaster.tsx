import { useEffect, useRef } from 'react'
import { dismissToast, useToast } from '../lib/toast'
import { useT } from '../i18n'

const isTyping = (el: Element | null) =>
  !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || (el as HTMLElement).isContentEditable)

/** The one place toasts are shown. The status region is always in the page, so
 *  screen readers announce each new message.
 *
 *  A toast with an action (Undo) is easy to reach without a mouse:
 *  - the first Tab after it appears goes to its button, the next Tab goes back
 *    to where you were;
 *  - Ctrl+Z or Cmd+Z triggers it from anywhere;
 *  - the countdown pauses while the toast is hovered or focused. */
export function Toaster() {
  const { t } = useT()
  const item = useToast()
  const boxRef = useRef<HTMLDivElement>(null)
  const actionRef = useRef<HTMLButtonElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)

  const id = item?.id
  const duration = item?.duration ?? 0
  const hasAction = !!item?.action
  const runRef = useRef<() => void>(() => {})
  useEffect(() => {
    runRef.current = () => {
      if (!item?.action) return
      const back = returnTo.current
      returnTo.current = null
      dismissToast(item.id)
      // Hand focus back before the action runs, so the action can then move
      // it somewhere better (e.g. onto the restored task).
      if (back?.isConnected && boxRef.current?.contains(document.activeElement)) back.focus()
      item.action.onClick()
    }
  })

  useEffect(() => {
    if (id === undefined) return
    const box = boxRef.current
    let left = duration
    let started = performance.now()
    let timer: ReturnType<typeof setTimeout> | undefined
    let visited = false
    const close = () => {
      const back = returnTo.current
      returnTo.current = null
      if (back?.isConnected && box?.contains(document.activeElement)) back.focus()
      dismissToast(id)
    }
    const start = () => {
      clearTimeout(timer)
      started = performance.now()
      timer = setTimeout(close, left)
    }
    const pause = () => {
      clearTimeout(timer)
      left = Math.max(1500, left - (performance.now() - started))
    }
    const onKey = (e: KeyboardEvent) => {
      if (!hasAction) return
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'z') {
        if (isTyping(document.activeElement)) return
        e.preventDefault()
        runRef.current()
        return
      }
      const button = actionRef.current
      if (e.key !== 'Tab' || !button) return
      if (document.activeElement === button) {
        // Leaving the toast in either direction returns to where you were.
        const back = returnTo.current
        returnTo.current = null
        if (back?.isConnected) {
          e.preventDefault()
          back.focus()
        }
      } else if (!visited && !e.shiftKey) {
        visited = true
        returnTo.current = document.activeElement as HTMLElement | null
        e.preventDefault()
        button.focus()
      }
    }
    start()
    box?.addEventListener('pointerenter', pause)
    box?.addEventListener('pointerleave', start)
    box?.addEventListener('focusin', pause)
    box?.addEventListener('focusout', start)
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      box?.removeEventListener('pointerenter', pause)
      box?.removeEventListener('pointerleave', start)
      box?.removeEventListener('focusin', pause)
      box?.removeEventListener('focusout', start)
      document.removeEventListener('keydown', onKey)
    }
  }, [id, duration, hasAction])

  return (
    <div className="toaster no-print" aria-label={t('toast.label')} role="region">
      <div ref={boxRef} className="toast on-night" data-open={item ? 'true' : 'false'}>
        <p role="status" aria-live="polite" className="toast-msg">
          {item?.message ?? ''}
        </p>
        {item?.action && (
          <button ref={actionRef} type="button" className="toast-action" onClick={() => runRef.current()}>
            {item.action.label}
          </button>
        )}
      </div>
    </div>
  )
}
