import { useState, useCallback } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'

export default function TaskForm({ initial = null, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial?.title || '')
  const [description, setDescription] = useState(initial?.description || '')
  const [error, setError] = useState('')

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      if (!title.trim()) {
        setError('Заголовок обязателен')
        return
      }
      setError('')
      onSubmit({ title: title.trim(), description: description.trim() })
    }, [title, description, onSubmit]
  )

  return (
    <form onSubmit={handleSubmit} className="modal-form" noValidate>
      <Input
        id="task-title"
        label="Заголовок"
        required
        value={title}
        onChange={(e) => {
          setTitle(e.target.value)
          if (error) setError('')
        }}
        placeholder="Добавьте задачу"
        error={error}
      />
      <Input
        id="task-desc"
        label="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Добавьте детали (необязательно)"
      />
      <p className="modal-form_hint">*Обязательное поле</p>

      <div className="modal-form_actions">
        <button type="button" className="btn btn--secondary" onClick={onCancel}>
          Отмена
        </button>
        <Button type="submit">
          {initial ? 'Сохранить' : 'Создать задачу'}
        </Button>
      </div>
    </form>
  )
}