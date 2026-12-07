import { useEffect, useState } from 'react'

export function useDebounce(value: string) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), 300)
    return () => window.clearTimeout(timer)
  }, [value])

  return debouncedValue
}
