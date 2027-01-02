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
    // The rolling digits are decoration. The number itself is plain text for
    // screen readers: a label on a bare <span> is one browsers may ignore.
    <span className={`odo ${className}`}>
      <span className="sr-only">{ariaLabel ?? str}</span>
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
