import portfolio from '../data/portfolio'

/** Joins class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

/** True for absolute http(s) links, which should open in a new tab. */
export function isExternal(href: string) {
  return /^https?:\/\//i.test(href)
}

/** Props for an anchor that opens external links safely in a new tab. */
export function linkProps(href: string) {
  return isExternal(href) ? { href, target: '_blank', rel: 'noopener noreferrer' } : { href }
}

/** Splits "Ram Sharma" into ["Ram", "Sharma"] for the two-tone logo. */
export function splitName(name: string): [string, string] {
  const [first, ...rest] = name.trim().split(/\s+/)
  return [first ?? '', rest.join(' ')]
}

export function getInitials(text: string, max = 2) {
  return text
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, max)
    .map((word) => word[0]?.toUpperCase())
    .join('')
}

/** Small, stable string hash — used to pick colours for generated covers. */
export function hashString(value: string) {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

function parseMonth(value: string) {
  const [year, month = '1'] = value.split('-')
  return new Date(Number(year), Number(month) - 1, 1)
}

const monthFormatter = new Intl.DateTimeFormat(portfolio.meta.language, {
  month: 'short',
  year: 'numeric',
})

/** "2023-03" → "Mar 2023" (localised). */
export function formatMonth(value: string) {
  return monthFormatter.format(parseMonth(value))
}

/** Total months between two `YYYY-MM` values (inclusive). `end` defaults to now. */
export function monthsBetween(start: string, end?: string) {
  const from = parseMonth(start)
  const to = end ? parseMonth(end) : new Date()
  return Math.max(
    1,
    (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth()) + 1,
  )
}

/** 27 → "2 yrs 3 mos". */
export function formatDuration(totalMonths: number) {
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12
  const parts = []
  if (years) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`)
  if (months) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`)
  return parts.join(' ')
}
