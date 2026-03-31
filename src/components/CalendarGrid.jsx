import {
  formatDateKey,
  getCalendarDays,
  getWeekdayLabels,
  isSameDay,
} from '../utils/calendar'

function CalendarGrid({
  currentMonth,
  monthLabel,
  scheduledTasks,
  onTaskDrop,
  onMonthChange,
  onTaskDragStart,
  onTaskDragEnd,
  isCurrentMonth,
}) {
  const weekDayLabels = getWeekdayLabels()
  const calendarDays = getCalendarDays(currentMonth)
  const today = new Date()

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Calendar
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            {monthLabel}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onMonthChange(-1)}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => onMonthChange(1)}
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            Next
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        {weekDayLabels.map((label) => (
          <div key={label} className="rounded-xl bg-slate-50 px-2 py-3">
            {label}
          </div>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-2">
        {calendarDays.map((day) => {
          const dateKey = formatDateKey(day)
          const dayTasks = scheduledTasks[dateKey] ?? []
          const isToday = isSameDay(day, today)
          const insideCurrentMonth = isCurrentMonth(day, currentMonth)

          return (
            <div
              key={dateKey}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => onTaskDrop(day)}
              className={`min-h-32 rounded-2xl border p-2.5 transition sm:min-h-36 ${
                insideCurrentMonth
                  ? 'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40'
                  : 'border-slate-100 bg-slate-50/80 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex size-8 items-center justify-center rounded-full text-sm font-semibold ${
                    isToday
                      ? 'bg-slate-900 text-white'
                      : insideCurrentMonth
                        ? 'bg-slate-100 text-slate-700'
                        : 'bg-transparent text-slate-400'
                  }`}
                >
                  {day.getDate()}
                </span>
                {dayTasks.length > 0 && (
                  <span className="rounded-full bg-blue-100 px-2 py-1 text-[11px] font-semibold text-blue-700">
                    {dayTasks.length} task{dayTasks.length > 1 ? 's' : ''}
                  </span>
                )}
              </div>

              <div className="mt-3 space-y-2">
                {dayTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragEnd={onTaskDragEnd}
                    onDragStart={() => onTaskDragStart(task.id)}
                    className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-2.5 py-2 text-left text-xs font-medium text-white shadow-sm"
                  >
                    <p className="truncate">{task.title}</p>
                    <p className="mt-1 text-[11px] text-blue-100">{task.estimate}</p>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default CalendarGrid
