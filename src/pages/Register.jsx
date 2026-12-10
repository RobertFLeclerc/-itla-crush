import { useState } from 'react'
import { Heart, UserPlus } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../services/authService'

function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (loading) return

    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError('Completa todos los campos.')
      return
    }

    if (!/^[a-zA-Z0-9_]{3,30}$/.test(form.username.trim())) {
      setError(
        'El usuario debe tener entre 3 y 30 caracteres. Solo se permiten letras, números y guiones bajos.'
      )
      return
    }

    if (form.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    try {
      setLoading(true)

      await registerUser({
        firstName: form.firstName,
        lastName: form.lastName,
        username: form.username,
        password: form.password,
      })

      navigate('/', { replace: true })
    } catch (error) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          setError('Este nombre de usuario ya está registrado.')
          break

        case 'auth/weak-password':
          setError('La contraseña no es suficientemente segura.')
          break

        case 'auth/network-request-failed':
          setError('Error de conexión. Verifica tu Internet.')
          break

        case 'permission-denied':
          setError('No se pudo guardar el perfil del usuario.')
          break

        default:
          setError('No se pudo crear la cuenta. Inténtalo nuevamente.')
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

        <h1>Crea tu cuenta</h1>

        <p className="auth-description">
          Forma parte de la comunidad de ITLA Crush.
        </p>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">Nombre</label>

              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="Tu nombre"
                value={form.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Apellido</label>

              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="Tu apellido"
                value={form.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="username">Usuario</label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="Elige un nombre de usuario"
              autoComplete="username"
              value={form.username}
              onChange={handleChange}
              minLength={3}
              maxLength={30}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Mínimo 6 caracteres"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirmar contraseña
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Repite tu contraseña"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary btn-full"
            disabled={loading}
          >
            <UserPlus size={18} />
            {loading ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth-bottom">
          ¿Ya tienes una cuenta?{' '}
          <Link to="/login">Inicia sesión</Link>
        </p>
      </section>
    </main>
  )
}

export default Register