import { Heart, PenLine, MessageCircle, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import ConfessionCard from '../components/ConfessionCard'
import { useAuth } from '../context/useAuth'

const confessions = [
  {
    id: 1,
    author: 'Alex García',
    anonymous: true,
    recipient: 'María Pérez',
    message: 'Gracias por compartir tus conocimientos y ayudar a los demás.',
    date: 'Publicación de ejemplo',
    isPublic: true,
  },
  {
    id: 2,
    author: 'Daniel Rodríguez',
    anonymous: false,
    recipient: 'Laura Martínez',
    message: 'Admiro tu dedicación y entusiasmo por aprender.',
    date: 'Publicación de ejemplo',
    isPublic: true,
  },
  {
    id: 3,
    author: 'Carlos López',
    anonymous: true,
    recipient: 'Alex García',
    message: 'Gracias por tu compañerismo y por motivar a los demás.',
    date: 'Publicación de ejemplo',
    isPublic: false,
  },
  {
    id: 4,
    author: 'Laura Martínez',
    anonymous: false,
    recipient: 'Daniel Rodríguez',
    message: 'Valoro mucho tu amistad y tu actitud positiva.',
    date: 'Publicación de ejemplo',
    isPublic: false,
  },
]

function Home() {
  const { user } = useAuth()

  const publicConfessions = confessions.filter(
    (confession) => confession.isPublic
  )

  const privateConfessions = confessions.filter(
    (confession) => !confession.isPublic
  )

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-icon">
          <Heart size={42} />
        </div>

        <span className="hero-badge">
          Comunidad ITLASIANA
        </span>

        <h1>
          Los sentimientos también
          <span> tienen voz.</span>
        </h1>

        <p>
          Un espacio para expresar tus sentimientos
          y compartir mensajes con respeto.
        </p>

        <Link to="/create" className="btn-primary">
          <PenLine size={18} />
          Escribir declaración
        </Link>
      </section>

      <section className="feed">
        <div className="confession-notice">
          Demostración académica con usuarios y
          declaraciones ficticias.
        </div>

        <div className="section-heading">
          <MessageCircle size={24} />
          <h2>Declaraciones públicas</h2>
        </div>

        <p className="section-description">
          Ejemplos visibles para todos los visitantes.
        </p>

        <div className="confession-list">
          {publicConfessions.map((confession) => (
            <ConfessionCard
              key={confession.id}
              confession={confession}
            />
          ))}
        </div>
      </section>

      <section className="feed private-feed">
        <div className="section-heading">
          <Lock size={24} />
          <h2>Declaraciones privadas</h2>
        </div>

        <p className="section-description">
          Ejemplos visibles al iniciar sesión.
        </p>

        {user ? (
          <div className="confession-list">
            {privateConfessions.map((confession) => (
              <ConfessionCard
                key={confession.id}
                confession={confession}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Lock size={42} />

            <h2>Contenido privado</h2>

            <p>
              Inicia sesión para visualizar los
              ejemplos de declaraciones privadas.
            </p>

            <Link to="/login" className="btn-primary">
              Iniciar sesión
            </Link>
          </div>
        )}
      </section>
    </main>
  )
}

export default Home