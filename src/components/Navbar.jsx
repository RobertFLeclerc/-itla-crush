import { useState } from 'react'
import {
  Heart,
  LogIn,
  UserPlus,
  UserRound,
  LogOut,
  FileHeart,
} from 'lucide-react'

import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { logoutUser } from '../services/authService'

function Navbar() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState('')

  const username = user?.email?.split('@')[0] || 'Usuario'

  const handleLogout = async () => {
    if (loggingOut) return

    try {
      setError('')
      setLoggingOut(true)

      await logoutUser()

      navigate('/', { replace: true })
    } catch {
      setError('No se pudo cerrar la sesión.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="brand">
          <Heart size={28} />
          <span>ITLA Crush</span>
        </Link>

        <nav className="nav-links">
          {loading ? (
            <span className="nav-user">
              Cargando...
            </span>
          ) : user ? (
            <>
              <Link
                to="/my-confessions"
                className="btn-my-confessions"
              >
                <FileHeart size={18} />
                Mis declaraciones
              </Link>

              <span className="nav-user">
                <UserRound size={18} />
                {username}
              </span>

              <button
                type="button"
                className="btn-logout"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                <LogOut size={18} />
                {loggingOut
                  ? 'Cerrando sesión...'
                  : 'Cerrar sesión'}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-login">
                <LogIn size={18} />
                Iniciar sesión
              </Link>

              <Link to="/register" className="btn-primary">
                <UserPlus size={18} />
                Registrarse
              </Link>
            </>
          )}
        </nav>
      </div>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}
    </header>
  )
}

export default Navbar