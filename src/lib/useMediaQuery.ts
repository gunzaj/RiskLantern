import { useEffect, useState } from 'react'

const matches = (query: string) => typeof matchMedia === 'function' && matchMedia(query).matches

/** Live result of a CSS media query. False where matchMedia is missing. */
export function useMediaQuery(query: string): boolean {
  const [value, setValue] = useState(() => matches(query))
  useEffect(() => {
    if (typeof matchMedia !== 'function') return
    const mq = matchMedia(query)
    const on = () => setValue(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return value
}
