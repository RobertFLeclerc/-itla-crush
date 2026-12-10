import { Heart, UserRound, Globe, Lock } from 'lucide-react'

function ConfessionCard({ confession }) {
  const author = confession.anonymous
    ? 'Anónimo'
    : confession.author || 'Usuario de prueba'

  const visibility = confession.isPublic
    ? 'Declaración pública'
    : 'Declaración privada'

  return (
    <article className="confession-card">
      <div className="confession-header">
        <div className="avatar">
          <UserRound size={24} />
        </div>

        <div className="confession-author">
          <h3>{author}</h3>
          <span>{confession.date}</span>
        </div>

        <div className="visibility" title={visibility}>
          {confession.isPublic
            ? <Globe size={18} />
            : <Lock size={18} />}
        </div>
      </div>

      <div className="confession-recipient">
        <Heart size={16} />
        <span>Para: {confession.recipient}</span>
      </div>

      <p className="confession-message">
        {confession.message}
      </p>

      <div className="confession-footer">
        {visibility}
      </div>
    </article>
  )
}

export default ConfessionCard