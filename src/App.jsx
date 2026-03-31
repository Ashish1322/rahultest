import { useMemo, useState } from 'react'
import CalendarGrid from './components/CalendarGrid'
import TaskSidebar from './components/TaskSidebar'
import {
  addMonths,
  formatDateKey,
  formatMonthLabel,
  isSameMonth,
} from './utils/calendar'

const initialTasks = [
  {
    id: 'task-1',
    title: 'Design review',
    priority: 'High',
    estimate: '30 min',
  },
  {
    id: 'task-2',
    title: 'Client follow-up',
    priority: 'Medium',
    estimate: '45 min',
  },
  {
    id: 'task-3',
    title: 'Write sprint notes',
    priority: 'Low',
    estimate: '20 min',
  },
  {
    id: 'task-4',
    title: 'Prepare demo deck',
    priority: 'High',
    estimate: '60 min',
  },
]

function App() {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })
  const [tasks, setTasks] = useState(initialTasks)
  const [scheduledTasks, setScheduledTasks] = useState({})
  const [draggedTaskId, setDraggedTaskId] = useState(null)

  const scheduledTaskIds = useMemo(
    () =>
      Object.values(scheduledTasks)
        .flat()
        .map((task) => task.id),
    [scheduledTasks],
  )

  const unscheduledTasks = tasks.filter(
    (task) => !scheduledTaskIds.includes(task.id),
  )

  const handleMonthChange = (offset) => {
    setCurrentMonth((month) => addMonths(month, offset))
  }

  const handleDragStart = (taskId) => {
    setDraggedTaskId(taskId)
  }

  const handleDragEnd = () => {
    setDraggedTaskId(null)
  }

  const handleAddTask = (taskDetails) => {
    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: `task-${crypto.randomUUID()}`,
        ...taskDetails,
      },
    ])
  }

  const handleTaskDrop = (date) => {
    if (!draggedTaskId) {
      return
    }

    const taskToSchedule = tasks.find((task) => task.id === draggedTaskId)

    if (!taskToSchedule) {
      return
    }

    const nextDateKey = formatDateKey(date)

    setScheduledTasks((current) => {
      const nextEntries = Object.entries(current).reduce(
        (accumulator, [dateKey, items]) => {
          const remainingItems = items.filter((item) => item.id !== draggedTaskId)

          if (remainingItems.length > 0) {
            accumulator[dateKey] = remainingItems
          }

          return accumulator
        },
        {},
      )

      const existingDayItems = nextEntries[nextDateKey] ?? []
      nextEntries[nextDateKey] = [...existingDayItems, taskToSchedule]

      return nextEntries
    })

    setDraggedTaskId(null)
  }

  const scheduledCount = scheduledTaskIds.length
  const daysWithTasks = Object.keys(scheduledTasks).length

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <section className="rounded-3xl bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
                Task Planner
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Drag tasks onto a specific calendar date
              </h1>
              <p className="mt-3 text-sm text-slate-200 sm:text-base">
                Pick a task from the list, drop it on any day, and keep the full
                interaction stored locally in the UI.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <p className="text-sm text-blue-100">Scheduled tasks</p>
                <p className="mt-1 text-2xl font-semibold">{scheduledCount}</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <p className="text-sm text-blue-100">Active dates</p>
                <p className="mt-1 text-2xl font-semibold">{daysWithTasks}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
          <TaskSidebar
            draggedTaskId={draggedTaskId}
            onAddTask={handleAddTask}
            onTaskDragEnd={handleDragEnd}
            onTaskDragStart={handleDragStart}
            tasks={unscheduledTasks}
          />

          <CalendarGrid
            currentMonth={currentMonth}
            isCurrentMonth={isSameMonth}
            monthLabel={formatMonthLabel(currentMonth)}
            onMonthChange={handleMonthChange}
            onTaskDragEnd={handleDragEnd}
            onTaskDragStart={handleDragStart}
            onTaskDrop={handleTaskDrop}
            scheduledTasks={scheduledTasks}
          />
        </section>
      </div>
    </main>
  )
}

export default App
