import { useEffect, useRef, useState } from 'react'
import { useContenido } from '../data/contenido'
import { foto } from '../data/drive'
import { mensajes, servicios, sitio } from '../data/sitio'
import { sinMovimiento } from '../lib/movimiento'
import { enlaceWhatsapp, registrarContacto } from '../lib/whatsapp'
import { Flores } from './Flores'
import { Img } from './Img'
import type { Diseno } from './Selector'
import { VideoFondo } from './VideoFondo'

export function Hero({ diseno }: { diseno: Diseno }) {
  const [tercios, setTercios] = useState(false)
  // Con movimiento reducido o ahorro de datos el video no arranca solo
  const [suena] = useState(() => !sinMovimiento())
  const video = useRef<HTMLVideoElement>(null)
  const cuaderno = diseno === 'cuaderno'
  const conVideo = diseno === 'visor' || cuaderno
  const { drive } = useContenido().hero
  const archivoVideo = cuaderno ? sitio.heroVideoCuaderno : sitio.heroVideo
  const aprendiendo = sitio.aprendiendo || (import.meta.env.DEV ? '(completar en sitio.ts)' : '')

  // El video se inicia por código: así no depende de que el navegador respete el autoplay del HTML
  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    if (suena) v.play().catch(() => {})
  }, [suena, conVideo, drive])

  return (
    <section className="hero">
      <div className="hero-media">
        {conVideo && drive ? (
          <VideoFondo key={drive} id={drive} suena={suena} />
        ) : conVideo ? (
          <video ref={video} poster={foto(cuaderno ? sitio.heroPortadaCuaderno : sitio.heroPortada, 1600)} muted loop playsInline>
            {/* Dos formatos: si el navegador no trae H.264 (pasa en algunos Opera/Chromium de Linux), usa WebM */}
            <source src={archivoVideo} type='video/mp4; codecs="avc1.640028"' />
            <source src={archivoVideo.replace(/\.mp4$/, '.webm')} type="video/webm" />
          </video>
        ) : (
          sitio.heroFotos.map((f, i) => <Img key={f} src={f} alt={i ? '' : sitio.nombre} loading="eager" />)
        )}
        {cuaderno && <div className={`tercios${tercios ? ' on' : ''}`} aria-hidden="true" />}
      </div>
      {cuaderno && (
        <>
          <div className="hero-ctl">
            <button type="button" className="encuadrar" aria-pressed={tercios} onClick={() => setTercios(!tercios)}>
              ⌗ Encuadrar
            </button>
          </div>
          <Img className="hero-pola" src={sitio.foto} alt="" loading="eager" ancho={400} />
        </>
      )}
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
        {aprendiendo && <p className="aprendiendo"><small>Ahora estoy aprendiendo</small>{aprendiendo}</p>}
      </div>
      {diseno === 'jardin' && <Flores />}
    </section>
  )
}
