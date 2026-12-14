export function daysUntilBirthday(iso) {
  const [, month, day] = iso.split('-').map(Number)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let next = new Date(today.getFullYear(), month - 1, day)
  if (next < today) next = new Date(today.getFullYear() + 1, month - 1, day)
  return Math.round((next - today) / 86400000)
}

export function daysLabel(days) {
  if (days === 0) return 'Dnes'
  if (days === 1) return 'Zajtra'
  if (days >= 2 && days <= 4) return `O ${days} dni`
  return `O ${days} dní`
}

export function formatBirthday(iso) {
  const [, month, day] = iso.split('-').map(Number)
  return `${day}.${month}.`
}

export function plain(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}
