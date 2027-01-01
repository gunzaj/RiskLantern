/** Rolling vertical-strip odometer digits for score and remaining time. */
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

export function Odometer({
  value,
  className = '',
  ariaLabel,
}: {
  value: number
  className?: string
  ariaLabel?: string
}) {
  const str = String(Math.max(0, Math.round(value)))

  return (
    <span className={`odo ${className}`} aria-label={ariaLabel ?? str}>
      {str.split('').map((ch, idx) => {
        const digit = Number(ch)
        if (Number.isNaN(digit)) {
          return (
            <span key={idx} aria-hidden="true">
              {ch}
            </span>
          )
        }
        return (
          <span key={`${str.length}-${idx}`} className="odo-digit" aria-hidden="true">
            <span
              className="odo-strip"
              style={{ transform: `translateY(-${digit * 1.05}em)` }}
            >
              {DIGITS.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        )
      })}
    </span>
  )
}
