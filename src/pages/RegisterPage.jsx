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
    <div className="auth">
      <div className="auth_card">
        <h1 className="auth_title">Регистрация</h1>
        <p className="auth_subtitle">Создайте аккаунт, чтобы начать</p>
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
          {errors.form && <div className="field_error" style={{ marginBottom: 15 }}>{errors.form}</div>}
          <Button type="submit" full>Зарегистрироваться</Button>
        </form>
        <div className="auth__footer">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </div>
      </div>
    </div>
  )
}