import { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault()
      const next = {}
      if (!email) next.email = 'Введите email'
      else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Некорректный email'
      if (!password) next.password = 'Введите пароль'
      else if (password.length < 6) next.password = 'Минимум 6 символов'
      if (password !== confirm) next.confirm = 'Пароли не совпадают'
      setErrors(next)
      if (Object.keys(next).length) return

      try {
        register({ email, password })
        navigate('/', { replace: true })
      } catch (err) {
        setErrors({ form: err.message })
      }
    },
    [email, password, confirm, register, navigate]
  )

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
      <div className="bg-white border border-gray-200 rounded-xl p-8 w-full max-w-md shadow-sm">
        <h1 className="text-2xl font-bold text-center mb-2 text-gray-900">Регистрация</h1>
        <p className="text-center text-gray-500 text-sm mb-6">Создайте аккаунт, чтобы начать</p>
        <form onSubmit={handleSubmit} noValidate>
          <Input
            id="reg-email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            placeholder="Ваш email"
          />
          <Input
            id="reg-password"
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="Минимум 6 символов"
          />
          <Input
            id="reg-confirm"
            label="Повторите пароль"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            error={errors.confirm}
            placeholder="Повторите пароль"
          />
          {errors.form && <div className="text-red-500 text-sm mb-4">{errors.form}</div>}
          <Button type="submit" full>Зарегистрироваться</Button>
        </form>
        <div className="text-center text-sm text-gray-500 mt-6">
          Уже есть аккаунт? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Войти</Link>
        </div>
      </div>
    </div>
  )
}