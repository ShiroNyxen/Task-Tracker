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
    <div className="auth">
      <div className="auth_card">
        <h1 className="auth_title">Вход</h1>
        <p className="auth_subtitle">Войдите, чтобы управлять задачами</p>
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
          {errors.form && <div className="field_error" style={{ marginBottom: 15 }}>{errors.form}</div>}
          <Button type="submit" full>Войти</Button>
        </form>
        <div className="auth_footer">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </div>
      </div>
    </div>
  )
}