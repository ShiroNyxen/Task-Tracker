import {useState, useEffect, useCallback} from 'react'
import {storage} from '../api/storage.js'

export function useTasks(userId){
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    if (!userId) return
    const all = storage.getTasks()
    setTasks(all.filter((t) => t.userId === userId))
  }, [userId])

  const persist = useCallback(
    (nextUserTasks) => {
      const others = storage.getTasks().filter((t) => t.userId !== userId)
      storage.saveTasks([...others, ...nextUserTasks])
      setTasks(nextUserTasks)
    }, [userId]
  )

  const addTask = useCallback(
    ({ title, description }) => {
      const newTask = {
        id: crypto.randomUUID(),
        userId,
        title,
        description: description || '',
        createdAt: new Date().toISOString(),
        done: false,
      }
      persist([...tasks, newTask])
    }, [tasks, userId, persist]
  )

  const updateTask = useCallback(
    (id, patch) => {
      persist(tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)))
    }, [tasks, persist]
  )

  const removeTask = useCallback(
    (id) => {
      persist(tasks.filter((t) => t.id !== id))
    }, [tasks, persist]
  )

  const toggleDone = useCallback(
    (id) => {
      persist(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
    }, [tasks, persist]
  )

  return { tasks, addTask, updateTask, removeTask, toggleDone }
}