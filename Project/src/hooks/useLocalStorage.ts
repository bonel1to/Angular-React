import { useEffect, useState } from 'react'
import type { ZodType } from 'zod'

export function useLocalStorage<T>(key: string, initialValue: T, schema: ZodType<T>) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initialValue : schema.parse(JSON.parse(saved))
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn('Не удалось сохранить данные в браузере', error)
    }
  }, [key, value])

  return [value, setValue] as const
}
