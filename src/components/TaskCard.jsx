import { memo } from 'react'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
  }
 )
}

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className="task">
      <div className="task__title">{task.title}</div>
      {task.description && <div className="task_desc">{task.description}</div>}
      {task.done ? (
        <div className="task__done-label">Выполнено</div>
      ) : null}
      <div className="task_date">{formatDate(task.createdAt)}</div>
      <div className="task_actions">
        {!task.done && (
          <>
            <label className="task_check">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
              />
              Выполнить
            </label>
            <span className="task_dot">·</span>
          </>
        )}
        <button onClick={() => onEdit(task)}>Изменить</button>
        <span className="task_dot">·</span>
        <button onClick={() => onDelete(task.id)}>Удалить</button>
      </div>
    </div>
  )
}

export default memo(TaskCard)