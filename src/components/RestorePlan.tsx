import { useRef, useState } from 'react'
import { ConfirmDialog } from './ConfirmDialog'
import { Icon } from './Icon'
import { useT } from '../i18n'
import { parsePlanFile, type SavedPlan } from '../lib/restore'
import * as store from '../lib/storage'
import { toast } from '../lib/toast'

/** "Load a saved plan": reads a file saved earlier and puts its answers and
 *  progress back, for a new phone or a cleared browser. A plan that is already
 *  here is only replaced after the reader says so. */
export function RestorePlan({ onRestored, className = 'btn btn-secondary' }: { onRestored: () => void; className?: string }) {
  const { t } = useT()
  const input = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<{ plan: SavedPlan; skipped: number } | null>(null)

  function apply(found: { plan: SavedPlan; skipped: number }) {
    store.clear()
    store.save({ ...found.plan })
    setPending(null)
    toast(found.skipped > 0 ? t('restore.doneSkipped', { n: found.skipped }) : t('restore.done'))
    onRestored()
  }

  async function onFile(file: File | undefined) {
    if (!file) return
    let text = ''
    try {
      // A plan file is a few hundred kilobytes. Anything far larger is not one.
      if (file.size > 4 * 1024 * 1024) {
        toast(t('restore.err.tooBig'))
        return
      }
      text = await file.text()
    } catch {
      toast(t('restore.err.damaged'))
      return
    }
    const result = parsePlanFile(text)
    if (!result.ok) {
      toast(t(`restore.err.${result.error}` as const))
      return
    }
    const found = { plan: result.plan, skipped: result.skipped }
    if (Object.keys(store.load().answers).length > 0) setPending(found)
    else apply(found)
  }

  return (
    <>
      <button type="button" className={className} data-restore="true" onClick={() => input.current?.click()}>
        <Icon name="upload" className="icon-sm" />
        {t('restore.load')}
      </button>
      <input
        ref={input}
        type="file"
        accept=".html,.htm,.json,text/html,application/json"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        data-restore-input="true"
        onChange={(e) => {
          const file = e.target.files?.[0]
          // Picking the same file twice must fire again.
          e.target.value = ''
          void onFile(file)
        }}
      />
      <ConfirmDialog
        open={pending !== null}
        title={t('restore.confirm.title')}
        text={t('restore.confirm.text')}
        confirmLabel={t('restore.confirm.yes')}
        cancelLabel={t('restore.confirm.no')}
        onConfirm={() => pending && apply(pending)}
        onCancel={() => setPending(null)}
      />
    </>
  )
}
