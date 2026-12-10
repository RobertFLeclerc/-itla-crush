import { useEffect, useState } from 'react'
import {
  Heart,
  Plus,
  Trash2,
  Lock,
  FileHeart,
  ArrowLeft,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import {
  getMyConfessions,
  deleteConfession,
} from '../services/confessionService'

function MyConfessions() {
  const [confessions, setConfessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    let active = true

    async function loadConfessions() {
      try {
        const data = await getMyConfessions()

        if (active) {
          setConfessions(data)
        }
      } catch {
        if (active) {
          setError('No se pudieron cargar las declaraciones.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadConfessions()

    return () => {
      active = false
    }
  }, [])

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      '¿Estás seguro de que deseas eliminar esta declaración?'
    )

    if (!confirmed) return

    setError('')
    setSuccess('')
    setDeleting(id)

    try {
      await deleteConfession(id)

      setConfessions((previous) =>
        previous.filter((confession) => confession.id !== id)
      )

      setSuccess('Declaración eliminada correctamente.')
    } catch {
      setError('No se pudo eliminar la declaración.')
    } finally {
      setDeleting(null)
    }
  }

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Fecha no disponible'

    return timestamp.toDate().toLocaleDateString('es-DO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  return (
    <main className="my-confessions-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} />
        Volver al inicio
      </Link>

      <div className="my-confessions-header">
        <div>
          <div className="section-heading">
            <FileHeart size={28} />
            <h1>Mis declaraciones</h1>
          </div>

          <p className="section-description">
            Consulta y administra tus borradores privados.
          </p>
        </div>

        <Link to="/create" className="btn-primary">
          <Plus size={18} />
          Nueva declaración
        </Link>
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

      <div className="confession-stats">
        <div className="stat-card">
          <strong>{loading ? '—' : confessions.length}</strong>
          <span>Total de declaraciones</span>
        </div>

        <div className="stat-card">
          <strong>
            {loading
              ? '—'
              : confessions.filter((item) => !item.isPublic).length}
          </strong>
          <span>Borradores privados</span>
        </div>
      </div>

      {loading ? (
        <div className="empty-state">
          <p>Cargando declaraciones...</p>
        </div>
      ) : error && confessions.length === 0 ? (
        <div className="empty-state">
          <p>Recarga la página para volver a intentarlo.</p>
        </div>
      ) : confessions.length === 0 ? (
        <div className="empty-state">
          <Heart size={48} />

          <h2>Aún no tienes declaraciones</h2>

          <p>
            Tus borradores aparecerán en esta sección.
          </p>

          <Link to="/create" className="btn-primary">
            <Plus size={18} />
            Crear declaración
          </Link>
        </div>
      ) : (
        <div className="confession-list">
          {confessions.map((confession) => (
            <article
              className="my-confession-card"
              key={confession.id}
            >
              <div className="my-confession-top">
                <div>
                  <h3>
                    {confession.anonymous ? 'Anónimo' : 'Mi declaración'}
                  </h3>

                  <span className="confession-date">
                    {formatDate(confession.createdAt)}
                  </span>
                </div>

                <Lock size={20} />
              </div>

              <div className="my-confession-recipient">
                <Heart size={17} />
                Para: {confession.recipient}
              </div>

              <p className="my-confession-message">
                {confession.message}
              </p>

              <div className="my-confession-bottom">
                <span className="private-status">
                  <Lock size={14} />
                  Borrador privado
                </span>

                <button
                  type="button"
                  className="btn-delete"
                  disabled={deleting !== null}
                  onClick={() => handleDelete(confession.id)}
                >
                  <Trash2 size={17} />

                  {deleting === confession.id
                    ? 'Eliminando...'
                    : 'Eliminar'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default MyConfessions