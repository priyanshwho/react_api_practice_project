export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export function formatLabel(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function clampText(value: string, limit = 24) {
  if (value.length <= limit) {
    return value
  }

  return `${value.slice(0, limit - 1)}…`
}