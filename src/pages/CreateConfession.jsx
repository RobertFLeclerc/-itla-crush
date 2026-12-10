import { useState } from 'react'
import { Heart, Send, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { createConfession } from '../services/confessionService'

const demoUsers = [
  'Alex García',
  'María Pérez',
  'Daniel Rodríguez',
  'Laura Martínez',
  'Carlos López',
]

const initialForm = {
  recipient: '',
  otherRecipient: '',
  message: '',
  anonymous: false,
  isPublic: true,
}

function CreateConfession() {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }))

    setError('')
    setSuccess('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (loading) return

    const recipient =
      form.recipient === 'OTRO'
        ? form.otherRecipient.trim()
        : form.recipient.trim()

    if (!recipient) {
      setError('Selecciona o introduce un destinatario ficticio.')
      return
    }

    if (recipient.length > 60) {
      setError('El destinatario no puede superar los 60 caracteres.')
      return
    }

    if (form.message.trim().length < 10) {
      setError('El mensaje debe tener al menos 10 caracteres.')
      return
    }

    if (form.message.length > 500) {
      setError('El mensaje no puede superar los 500 caracteres.')
      return
    }

    try {
      setLoading(true)

      await createConfession({
        recipient,
        message: form.message,
        anonymous: form.anonymous,
      })

      setSuccess(
        'Tu declaración se guardó correctamente como borrador privado.'
      )

      setForm(initialForm)
    } catch (error) {
      switch (error.code) {
        case 'permission-denied':
          setError('No tienes permiso para guardar la declaración.')
          break

        case 'unavailable':
          setError('Error de conexión. Inténtalo nuevamente.')
          break

        default:
          setError('No se pudo guardar la declaración.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card confession-form-card">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>

        <div className="auth-icon">
          <Heart size={36} />
        </div>

        <h1>Escribe una declaración</h1>

        <p className="auth-description">
          Expresa tus sentimientos con respeto.
        </p>

        <div className="confession-notice">
          Demostración académica. Utiliza únicamente nombres
          ficticios y mensajes respetuosos. Las declaraciones
          se guardarán como borradores privados.
        </div>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="success-message" role="status">
            {success}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="recipient">¿Para quién?</label>

            <select
              id="recipient"
              name="recipient"
              value={form.recipient}
              onChange={handleChange}
              disabled={loading}
              required
            >
              <option value="" disabled>
                Selecciona un destinatario
              </option>

              {demoUsers.map((user) => (
                <option key={user} value={user}>
                  {user}
                </option>
              ))}

              <option value="OTRO">OTRO</option>
            </select>
          </div>

          {form.recipient === 'OTRO' && (
            <div className="form-group">
              <label htmlFor="otherRecipient">
                Nombre del destinatario
              </label>

              <input
                id="otherRecipient"
                name="otherRecipient"
                type="text"
                placeholder="Nombre ficticio del destinatario"
                value={form.otherRecipient}
                onChange={handleChange}
                maxLength={60}
                disabled={loading}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="message">Tu declaración</label>

            <textarea
              id="message"
              name="message"
              placeholder="Escribe tu mensaje aquí..."
              value={form.message}
              onChange={handleChange}
              rows={6}
              maxLength={500}
              disabled={loading}
              required
            />

            <span className="character-counter">
              {form.message.length}/500 caracteres
            </span>
          </div>

          <label className="checkbox-option">
            <input
              type="checkbox"
              name="anonymous"
              checked={form.anonymous}
              onChange={handleChange}
              disabled={loading}
            />

            Mostrar como anónimo en la vista de prueba
          </label>

          <label className="checkbox-option">
            <input
              type="checkbox"
              name="isPublic"
              checked={form.isPublic}
              onChange={handleChange}
              disabled={loading}
            />

            Declaración pública (demostración)
          </label>

          <p className="visibility-description">
            {form.isPublic
              ? 'Modo de prueba: visibilidad pública.'
              : 'Modo de prueba: visibilidad para usuarios autenticados.'}
          </p>

          <button
            type="submit"
            className="btn-primary btn-full"
            disabled={loading}
          >
            <Send size={18} />
            {loading ? 'Guardando...' : 'Guardar declaración'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default CreateConfession