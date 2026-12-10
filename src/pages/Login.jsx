import { useState } from 'react'
import { Heart, UserRound, Lock, LogIn } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../services/authService'

function Login() {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (loading) return

    if (!username.trim() || !password) {
      setError('Completa todos los campos.')
      return
    }

    if (!/^[a-zA-Z0-9_]{3,30}$/.test(username.trim())) {
      setError('Introduce un nombre de usuario válido.')
      return
    }

    try {
      setLoading(true)

      await loginUser(username, password)

      navigate('/', { replace: true })
    } catch (error) {
      switch (error.code) {
        case 'auth/invalid-credential':
        case 'auth/user-not-found':
        case 'auth/wrong-password':
          setError('El usuario o la contraseña son incorrectos.')
          break

        case 'auth/too-many-requests':
          setError('Demasiados intentos. Inténtalo más tarde.')
          break

        case 'auth/network-request-failed':
          setError('Error de conexión. Verifica tu Internet.')
          break

        case 'auth/user-disabled':
          setError('Esta cuenta ha sido deshabilitada.')
          break

        default:
          setError('No se pudo iniciar sesión. Inténtalo nuevamente.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-icon">
          <Heart size={36} />
        </div>

        <h1>Bienvenido de nuevo</h1>

        <p className="auth-description">
          Inicia sesión en tu cuenta de ITLA Crush.
        </p>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Usuario</label>

            <div className="input-wrapper">
              <UserRound size={18} />

              <input
                id="username"
                type="text"
                placeholder="Introduce tu usuario"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>

            <div className="input-wrapper">
              <Lock size={18} />

              <input
                id="password"
                type="password"
                placeholder="Introduce tu contraseña"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary btn-full"
            disabled={loading}
          >
            <LogIn size={18} />
            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </button>
        </form>

        <p className="auth-bottom">
          ¿No tienes una cuenta?{' '}
          <Link to="/register">Regístrate aquí</Link>
        </p>
      </section>
    </main>
  )
}

export default Login