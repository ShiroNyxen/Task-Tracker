import { useAuth } from '../context/AuthContext.jsx'

export default function Header() {
  const { logout, user } = useAuth()

  return (
    <header className="bg-[#1e3a5f] text-white px-8 py-4 flex justify-between items-center">
      <div className="font-bold text-lg tracking-wide">Task Tracker</div>
      <div className="flex items-center gap-5">
        {user && <span className="text-sm opacity-80">{user.email}</span>}
        <button className="text-sm font-semibold uppercase tracking-wider opacity-90 hover:opacity-100 hover:underline"  onClick={logout}>Выйти</button>
      </div>
    </header>
  )
}