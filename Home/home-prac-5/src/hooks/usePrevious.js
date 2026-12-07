import { useEffect, useRef } from 'react'

export function usePrevious(value) {
  const previousValue = useRef(undefined)

  useEffect(() => {
    previousValue.current = value
  }, [value])

  return previousValue.current
}
