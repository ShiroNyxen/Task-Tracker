import { memo } from 'react'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
  })
}

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className="py-4 border-b border-gray-100 last:border-0">
      <div className="font-semibold text-gray-900 text-[15px] mb-1.5">{task.title}</div>
      {task.description && <div className="text-gray-500 text-sm mb-1.5">{task.description}</div>}
      {task.done ? (
        <div className="text-gray-500 text-sm mb-1.5">Выполнено</div>
      ) : null}
      <div className="text-gray-400 text-xs mb-2">{formatDate(task.createdAt)}</div>
      <div className="flex items-center gap-2.5 text-sm text-gray-500">
        {!task.done && (
          <>
            <label className="flex items-center gap-1.5 cursor-pointer hover:text-gray-700">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
                className="w-4 h-4 accent-blue-600 cursor-pointer rounded border-gray-300"/>Выполнить</label>

            <span className="text-gray-300">·</span>
          </>
        )}
        <button onClick={() => onEdit(task)} className="hover:text-blue-600 hover:underline">Изменить</button>
        <span className="text-gray-300">·</span>
        <button onClick={() => onDelete(task.id)} className="hover:text-red-500 hover:underline">Удалить</button>
      </div>
    </div>
  )
}

export default memo(TaskCard)