import '../styles/sheet.css'

/** A square check box. The tick is always in the markup and draws itself in
 *  when the box becomes checked. */
export function Check({ checked }: { checked: boolean }) {
  return (
    <span aria-hidden="true" className={`check-box${checked ? ' is-checked' : ''}`}>
      <svg viewBox="0 0 14 14">
        <path d="M2.5 7.4 5.6 10.5 11.5 3.9" pathLength="1" />
      </svg>
    </span>
  )
}
