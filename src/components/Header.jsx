import { useAuth } from '../context/AuthContext.jsx'

export default function Header() {
  const { logout, user } = useAuth()

  return (
    <header className="header">
      <div className="header__logo">Task Tracker</div>
      <div className="header__right">
        {user && <span className="header__user">{user.email}</span>}
        <button className="header__logout" onClick={logout}>Выйти</button>
      </div>
    </header>
  )
}