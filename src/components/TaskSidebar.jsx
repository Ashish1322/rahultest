import { useState } from 'react'

function TaskSidebar({
  tasks,
  draggedTaskId,
  onAddTask,
  onTaskDragStart,
  onTaskDragEnd,
}) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [estimate, setEstimate] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const trimmedEstimate = estimate.trim()

    if (!trimmedTitle) {
      return
    }

    onAddTask({
      title: trimmedTitle,
      priority,
      estimate: trimmedEstimate || '30 min',
    })

    setTitle('')
    setPriority('Medium')
    setEstimate('')
  }

  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Task List
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            Unscheduled tasks
          </h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          {tasks.length}
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-500">
        Drag any task card and drop it on a date in the calendar.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div>
          <label
            htmlFor="task-title"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Task title
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add a new task"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="task-priority"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Priority
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="task-estimate"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Estimate
            </label>
            <input
              id="task-estimate"
              type="text"
              value={estimate}
              onChange={(event) => setEstimate(event.target.value)}
              placeholder="30 min"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Add task
        </button>
      </form>

      <div className="mt-6 space-y-3">
        {tasks.length > 0 ? (
          tasks.map((task) => {
            const isDragging = draggedTaskId === task.id

            return (
              <article
                key={task.id}
                draggable
                onDragEnd={onTaskDragEnd}
                onDragStart={() => onTaskDragStart(task.id)}
                className={`cursor-grab rounded-2xl border p-4 transition ${
                  isDragging
                    ? 'scale-[0.98] border-blue-300 bg-blue-50 opacity-60'
                    : 'border-slate-200 bg-slate-50 hover:border-blue-200 hover:bg-blue-50/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">{task.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{task.estimate}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      task.priority === 'High'
                        ? 'bg-rose-100 text-rose-700'
                        : task.priority === 'Medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
              </article>
            )
          })
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
            All tasks are scheduled. Drag a task onto another date to move it.
          </div>
        )}
      </div>
    </aside>
  )
}

export default TaskSidebar
