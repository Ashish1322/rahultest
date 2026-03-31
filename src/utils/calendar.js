const weekDayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const monthFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
})

export function addMonths(date, amount) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1)
}

export function formatDateKey(date) {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function formatMonthLabel(date) {
  return monthFormatter.format(date)
}

export function isSameDay(firstDate, secondDate) {
  return formatDateKey(firstDate) === formatDateKey(secondDate)
}

export function isSameMonth(firstDate, secondDate) {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth()
  )
}

export function getWeekdayLabels() {
  const baseSunday = new Date(2026, 0, 4)

  return Array.from({ length: 7 }, (_, index) =>
    weekDayFormatter.format(new Date(2026, 0, baseSunday.getDate() + index)),
  )
}

export function getCalendarDays(monthDate) {
  const year = monthDate.getFullYear()
  const month = monthDate.getMonth()
  const firstDayOfMonth = new Date(year, month, 1)
  const startDayOffset = firstDayOfMonth.getDay()
  const calendarStart = new Date(year, month, 1 - startDayOffset)

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarStart)
    date.setDate(calendarStart.getDate() + index)
    return date
  })
}
