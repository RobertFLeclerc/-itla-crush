import { Heart } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Heart size={18} />
        <strong>ITLA Crush</strong>
      </div>

      <p>Proyecto final de Programación WEB</p>
      <p>Instituto Tecnológico de las Américas (ITLA)</p>
      <p>© 2026 ITLA Crush</p>
    </footer>
  )
}

export default Footer