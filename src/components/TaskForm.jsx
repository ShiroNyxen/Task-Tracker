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
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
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
        placeholder="Добавьте детали (необязательно)"/>

      <div className="flex justify-end gap-3 mt-2 pt-4 border-t border-gray-100">
        <button type="button" className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors" onClick={onCancel}>Отмена</button>

        <Button type="submit">
          {initial ? 'Сохранить' : 'Создать задачу'}
        </Button>
      </div>
    </form>
  )
}