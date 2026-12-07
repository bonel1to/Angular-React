const formatter = new Intl.DateTimeFormat('ru-RU', { timeZone: 'UTC' })

export function formatDate(date: string) {
  return formatter.format(new Date(date))
}
