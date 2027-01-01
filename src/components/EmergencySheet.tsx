import { useT } from '../i18n'

/** Printable 1-page Emergency and Family Recovery Sheet.
 *  With @media print + body.printing-emergency-sheet, ONLY this sheet prints. */
export function EmergencySheet({ onPrint }: { onPrint?: () => void }) {
  const { t } = useT()

  return (
    <section
      aria-labelledby="emergency-sheet-title"
      className="emergency-sheet"
      data-emergency-sheet="true"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-caption font-bold tracking-wide text-accent-text uppercase">
            risklantern
          </p>
          <h3 id="emergency-sheet-title" className="mt-0.5 text-h3 font-extrabold">
            {t('sheet.title')}
          </h3>
          <p className="mt-1 text-meta text-muted">{t('sheet.subtitle')}</p>
        </div>
        {onPrint && (
          <button type="button" onClick={onPrint} className="btn btn-primary no-print">
            {t('plan.exports.sheetBtn')}
          </button>
        )}
      </div>

      <p className="emergency-sheet-warn" role="note">
        {t('sheet.warning')}
      </p>

      <div className="emergency-sheet-grid">
        <div className="emergency-sheet-box">
          <h4 className="text-meta font-bold">{t('sheet.sectionContact')}</h4>
          <p className="mt-2 text-caption text-muted">{t('sheet.fieldName')}</p>
          <div className="emergency-sheet-line" />
          <p className="mt-2 text-caption text-muted">{t('sheet.fieldBackup')}</p>
          <div className="emergency-sheet-line" />
        </div>

        <div className="emergency-sheet-box">
          <h4 className="text-meta font-bold">{t('sheet.sectionNumbers')}</h4>
          <p className="mt-2 text-caption text-muted">{t('sheet.fieldBank')}</p>
          <div className="emergency-sheet-line" />
          <p className="mt-2 text-caption text-muted">{t('sheet.fieldCarrier')}</p>
          <div className="emergency-sheet-line" />
        </div>

        <div className="emergency-sheet-box sm:col-span-2">
          <h4 className="text-meta font-bold">{t('sheet.sectionAccess')}</h4>
          <p className="mt-2 text-caption text-muted">{t('sheet.fieldPm')}</p>
          <div className="emergency-sheet-line" />
          <p className="mt-2 text-caption text-muted">{t('sheet.fieldDevices')}</p>
          <div className="emergency-sheet-line" />
          <p className="mt-2 text-caption text-muted">{t('sheet.fieldDocs')}</p>
          <div className="emergency-sheet-line" />
        </div>
      </div>

      <div className="mt-4 rounded-card border border-line bg-paper p-3.5">
        <h4 className="text-meta font-bold">{t('sheet.sectionSteps')}</h4>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-meta">
          <li>{t('sheet.step1')}</li>
          <li>{t('sheet.step2')}</li>
          <li>{t('sheet.step3')}</li>
        </ol>
      </div>

      <p className="mt-3 text-caption text-muted">{t('sheet.footer')}</p>
    </section>
  )
}
