import { mensajes, sitio } from '../data/sitio'
import { enlaceWhatsapp, registrarContacto } from '../lib/whatsapp'
import { IconoChat } from './IconoChat'

export function Cierre() {
  return (
    <>
      <section className="end">
        <img className="av" src={sitio.foto} alt={sitio.nombre} width="88" height="88" loading="lazy" />
        <h2>{sitio.cierre}</h2>
        <div className="cta">
          <a className="btn ghost" href={`https://instagram.com/${sitio.instagram}`} target="_blank" rel="noopener">
            @{sitio.instagram}
          </a>
        </div>
      </section>
      <footer>© {new Date().getFullYear()} {sitio.nombre}</footer>
    </>
  )
}

export function BotonFlotante() {
  return (
    <a className="btn fab" href={enlaceWhatsapp(mensajes.flotante)} target="_blank" rel="noopener" onClick={() => registrarContacto('float')}>
      <IconoChat />
      Contactame
    </a>
  )
}
