import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { storage, seedDemoData } from '../api/storage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

  useEffect(() => {
    seedDemoData()
    const session = storage.getSession()
    if (session) setUser(session)
  }, [])

  const register = useCallback(({ email, password }) => {
    const users = storage.getUsers()
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('Пользователь с таким email уже существует')
    }
    const newUser = { id: crypto.randomUUID(), email, password }
    storage.saveUsers([...users, newUser])
    const session = { id: newUser.id, email: newUser.email }
    storage.setSession(session)
    setUser(session)
  }, [])

  const login = useCallback(({ email, password }) => {
    const users = storage.getUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) throw new Error('Неверный email или пароль')
    const session = { id: found.id, email: found.email }
    storage.setSession(session)
    setUser(session)
  }, [])

  const logout = useCallback(() => {
    storage.setSession(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, register, login, logout }),
    [user, register, login, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}