import { mensajes, sitio } from '../data/sitio'
import { enlaceWhatsapp, registrarContacto } from '../lib/whatsapp'
import { IconoChat } from './IconoChat'

export function Cierre() {
  return (
    <footer className="end" id="contacto">
      <h2>{sitio.cierre}</h2>
      <div className="cta">
        <a className="btn" href={enlaceWhatsapp(mensajes.flotante)} target="_blank" rel="noopener" onClick={() => registrarContacto('cierre')}>
          <IconoChat />
          Escribime por WhatsApp
        </a>
        <a className="btn ghost" href={`https://instagram.com/${sitio.instagram}`} target="_blank" rel="noopener">@{sitio.instagram}</a>
      </div>
      <p>© {new Date().getFullYear()} {sitio.nombre}</p>
    </footer>
  )
}
