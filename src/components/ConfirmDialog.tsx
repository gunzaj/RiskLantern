import { useId, useRef } from 'react'
import { useDialog } from '../lib/useDialog'

/** Small modal question for an action that removes something. Focus starts on
 *  the safe answer, Esc and the backdrop both mean "no". */
export function ConfirmDialog({
  open,
  title,
  text,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  text: string
  confirmLabel: string
  cancelLabel: string
  onConfirm: () => void
  onCancel: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const textId = useId()
  useDialog(ref, open, onCancel, { initialFocus: cancelRef })
  if (!open) return null
  return (
    <div className="confirm-wrap no-print">
      <div className="confirm-scrim" onClick={onCancel} aria-hidden="true" />
      <div
        ref={ref}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={textId}
        tabIndex={-1}
        className="confirm"
      >
        <h2 id={titleId} className="text-h3 font-bold">
          {title}
        </h2>
        <p id={textId} className="mt-2 text-meta text-muted">
          {text}
        </p>
        <div className="mt-5 flex flex-wrap justify-end gap-2.5">
          <button ref={cancelRef} type="button" className="btn btn-secondary" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
