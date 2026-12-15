import { foto } from '../data/drive'
import { mensajes, servicios, sitio } from '../data/sitio'
import { enlaceWhatsapp, registrarContacto } from '../lib/whatsapp'
import { Flores } from './Flores'
import { Img } from './Img'
import type { Diseno } from './Selector'

export function Hero({ diseno }: { diseno: Diseno }) {
  return (
    <section className="hero">
      <div className="hero-media">
        {diseno === 'visor' ? (
          <video src={sitio.heroVideo} poster={foto(sitio.heroPortada, 1600)} autoPlay muted loop playsInline />
        ) : (
          sitio.heroFotos.map((f, i) => <Img key={f} src={f} alt={i ? '' : sitio.nombre} loading="eager" />)
        )}
      </div>
      <div className="hero-txt">
        <p className="mano">Hola, soy Cami</p>
        <h1>{sitio.titular}</h1>
        <p className="bajada">{sitio.bajada}</p>
        <div className="cta">
          <a className="btn" href="#proyectos">Ver proyectos</a>
          <a className="btn ghost" href={enlaceWhatsapp(mensajes.flotante)} target="_blank" rel="noopener" onClick={() => registrarContacto('hero')}>
            Escribime
          </a>
        </div>
        <ul className="servicios">
          {servicios.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>
      {diseno === 'jardin' && <Flores />}
    </section>
  )
}
