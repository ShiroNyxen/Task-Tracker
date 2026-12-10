import { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      const next = {}
      if (!email) next.email = 'Введите email'
      else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Некорректный email'
      if (!password) next.password = 'Введите пароль'
      setErrors(next)
      if (Object.keys(next).length) return

      try {
        login({ email, password })
        navigate('/', { replace: true })
      } catch (err) {
        setErrors({ form: err.message })
      }
    },
    [email, password, login, navigate]
  )

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      <div className="bg-white border border-gray-200 rounded-xl p-8 w-full max-w-md shadow-sm">
        <h1 className="text-2xl font-bold text-center mb-2 text-gray-900">Вход</h1>
        <p className="text-center text-gray-500 text-sm mb-6">Войдите, чтобы управлять задачами</p>
        <form onSubmit={handleSubmit} noValidate>
          <Input
            id="login-email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="Ваш email"
          />
          <Input
            id="login-password"
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="Ваш пароль"
          />
          {errors.form && <div className="text-red-500 text-sm mb-4">{errors.form}</div>}
          <Button type="submit" full>Войти</Button>
        </form>
        <div className="text-center text-sm text-gray-500 mt-6">
          Нет аккаунта? <Link to="/register" className="text-blue-600 font-semibold hover:underline">Зарегистрироваться</Link>
        </div>
      </div>
    </div>
  )
}