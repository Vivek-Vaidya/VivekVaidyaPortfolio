const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function toMonthIndex(ym) {
  const [yearStr, monthStr] = ym.split('-')
  return Number(yearStr) * 12 + (Number(monthStr) - 1)
}

function getCurrentMonthIndex(now = new Date()) {
  return now.getFullYear() * 12 + now.getMonth()
}

/**
 * Formats a 'YYYY-MM' string as e.g. 'Feb 2025'.
 */
export function formatMonthYear(ym) {
  const [yearStr, monthStr] = ym.split('-')
  const monthIdx = Number(monthStr) - 1
  return `${MONTH_NAMES[monthIdx]} ${yearStr}`
}

/**
 * Formats a role's period label, e.g. 'Feb 2025 – Present' or 'Oct 2024 – Feb 2025'.
 */
export function formatPeriod(startDate, endDate = null) {
  const start = formatMonthYear(startDate)
  const end = endDate ? formatMonthYear(endDate) : 'Present'
  return `${start} – ${end}`
}

/**
 * Calculates inclusive month count between startDate and endDate (or today if null).
 */
export function getRoleMonths(startDate, endDate = null, now = new Date()) {
  const startIdx = toMonthIndex(startDate)
  const endIdx = endDate ? toMonthIndex(endDate) : getCurrentMonthIndex(now)
  if (endIdx < startIdx) return 0
  return endIdx - startIdx + 1
}

/**
 * Formats a month count as e.g. '5 mos', '1 yr', '1 yr 4 mos', '2 yrs 3 mos'.
 */
export function formatDuration(totalMonths) {
  if (totalMonths <= 0) return 'Less than 1 mo'
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts = []
  if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`)
  if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`)
  return parts.join(' ')
}

/**
 * Formats a month count as compact decimal years for KPI tiles, e.g. '2.3 yrs' or '2 yrs'.
 */
export function formatYearsCompact(totalMonths) {
  if (totalMonths <= 0) return '0 yrs'
  if (totalMonths % 12 === 0) {
    const yrs = totalMonths / 12
    return `${yrs} ${yrs === 1 ? 'yr' : 'yrs'}`
  }
  const rounded = Math.round((totalMonths / 12) * 10) / 10
  return `${rounded} ${rounded === 1 ? 'yr' : 'yrs'}`
}

/**
 * Sums non-overlapping inclusive months across a list of roles,
 * merging overlapping or back-to-back intervals so transition months are never double-counted.
 */
export function getTotalExperienceMonths(roles, now = new Date()) {
  const currentIdx = getCurrentMonthIndex(now)

  const intervals = roles
    .filter(r => r.startDate)
    .map(r => {
      const start = toMonthIndex(r.startDate)
      const end = r.endDate ? toMonthIndex(r.endDate) : currentIdx
      return { start, end }
    })
    .filter(iv => iv.end >= iv.start)
    .sort((a, b) => a.start - b.start)

  if (intervals.length === 0) return 0

  const merged = [intervals[0]]
  for (let i = 1; i < intervals.length; i++) {
    const prev = merged[merged.length - 1]
    const curr = intervals[i]
    if (curr.start <= prev.end + 1) {
      prev.end = Math.max(prev.end, curr.end)
    } else {
      merged.push(curr)
    }
  }

  return merged.reduce((sum, iv) => sum + (iv.end - iv.start + 1), 0)
}
