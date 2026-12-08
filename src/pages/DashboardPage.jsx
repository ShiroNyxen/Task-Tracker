import { useState, useCallback, useMemo } from 'react'
import Header from '../components/Header.jsx'
import Button from '../components/Button.jsx'
import TaskCard from '../components/TaskCard.jsx'
import TaskForm from '../components/TaskForm.jsx'
import Modal from '../components/Modal.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useTasks } from '../hooks/useTasks.js'

export default function DashboardPage() {
  const { user } = useAuth()
  const { tasks, addTask, updateTask, removeTask, toggleDone } = useTasks(user?.id)
  
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const activeTasks = useMemo(() => tasks.filter((t) => !t.done), [tasks])
  const doneTasks = useMemo(() => tasks.filter((t) => t.done), [tasks])

  const openCreateModal = useCallback(() =>{
    setEditingTask(null)
    setIsModalOpen(true)
  }, [])

  const openEditModal = useCallback((task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }, [])

  const closeModal = useCallback(() =>{
    setIsModalOpen(false)
    setEditingTask(null)
  }, [])

  const handleSubmit = useCallback((data) => {
    if (editingTask) {
      updateTask(editingTask.id, data)
    } else {
      addTask(data)
    }

    closeModal()
  }, [editingTask, addTask, updateTask, closeModal])

  const handleDelete = useCallback((id) => {
    if (window.confirm('Удалить задачу?')) removeTask(id)
  }, [removeTask])

  return (
    <>
      <Header />
      <main className="page">
        <div className="page_top">
          <h1 className="page_title">Мои задачи</h1>
          <Button onClick={openCreateModal}>Новая задача</Button>
        </div>

        <div className="columns">
          <section className="column">
            <h2 className="column_title">В работе</h2>
            {activeTasks.length === 0 ? (
              <div className="column_empty">Нет активных задач</div>
            ) : (
              activeTasks.map((task) =>(
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleDone}
                  onEdit={openEditModal}
                  onDelete={handleDelete}/>
              ))
            )}
          </section>
          <section className="column">
            <h2 className="column_title">Выполнено</h2>
            {doneTasks.length === 0 ? (
              <div className="column_empty">Пока нет выполненных задач</div>
            ) : (
              doneTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleDone}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                />
              ))
            )}
          </section>
        </div>
      </main>

      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title={editingTask ? 'Редактировать задачу' : 'Новая задача'}>
        <TaskForm 
          initial={editingTask} 
          onSubmit={handleSubmit} 
          onCancel={closeModal} />
      </Modal>
    </>
  )
}