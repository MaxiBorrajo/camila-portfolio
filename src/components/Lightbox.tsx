import { useEffect, useRef, useState } from 'react'
import { foto } from '../data/drive'
import { mensajes } from '../data/sitio'
import type { Abrible, Trabajo } from '../data/tipos'
import { enlaceDeDrive, videoOriginal } from '../lib/enlaces'
import { enlaceWhatsapp, registrarContacto } from '../lib/whatsapp'
import { DetalleCaso } from './DetalleCaso'
import { IconoChat } from './IconoChat'
import { Img } from './Img'

interface Props {
  lista: Abrible[]
  indice: number
  onCerrar: () => void
}

export function Lightbox({ lista, indice, onCerrar }: Props) {
  const [i, setI] = useState(indice)
  const toqueX = useRef<number | null>(null)
  const botonCerrar = useRef<HTMLButtonElement>(null)

  // Un caso se recorre como: detalle + cada una de sus piezas
  const primero = lista[0]
  const caso = primero.tipo === 'caso' ? primero.caso : null
  const total = caso ? caso.piezas.length + 1 : lista.length
  const mover = (paso: number) => setI((x) => (x + paso + total) % total)

  const actual = caso ? null : lista[i]
  const trabajo = actual?.tipo === 'trabajo' ? actual.trabajo : null
  const pieza = caso && i > 0 ? caso.piezas[i - 1] : null

  const titulo = caso ? caso.titulo : trabajo!.titulo
  const mensaje = caso
    ? mensajes.caso(caso.titulo)
    : trabajo!.tipo === 'nota' ? mensajes.nota : mensajes.trabajo(titulo)
  const textoBoton = caso ? 'Quiero resultados así' : trabajo!.tipo === 'nota' ? 'Quiero notas así' : 'Quiero algo así'

  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null
    document.documentElement.classList.add('lbo')
    botonCerrar.current?.focus()
    return () => {
      document.documentElement.classList.remove('lbo')
      anterior?.focus()
    }
  }, [])

  useEffect(() => {
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar()
      else if (e.key === 'ArrowLeft') mover(-1)
      else if (e.key === 'ArrowRight') mover(1)
    }
    document.addEventListener('keydown', alTeclear)
    return () => document.removeEventListener('keydown', alTeclear)
  })

  const cerrarEnFondo = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onCerrar()
  }

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Ver en grande"
      onClick={cerrarEnFondo}
      onTouchStart={(e) => { toqueX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (toqueX.current === null) return
        const d = e.changedTouches[0].clientX - toqueX.current
        toqueX.current = null
        if (Math.abs(d) > 60 && (e.target as HTMLElement).tagName !== 'VIDEO') mover(d < 0 ? 1 : -1)
      }}
    >
      <button ref={botonCerrar} type="button" className="lbx lbc" aria-label="Cerrar" onClick={onCerrar}>×</button>
      <button type="button" className="lbx lbp" aria-label="Anterior" onClick={() => mover(-1)}>‹</button>
      <button type="button" className="lbx lbn" aria-label="Siguiente" onClick={() => mover(1)}>›</button>

      <div className="lbs" onClick={cerrarEnFondo}>
        {trabajo && <Vista key={i} trabajo={trabajo} />}
        {caso && (pieza ? <Img key={pieza.src} src={pieza.src} alt={pieza.alt} ancho={1600} /> : <DetalleCaso {...caso} />)}
      </div>

      <div className="lbb">
        <span>
          <span>{pieza ? `${titulo} · ${pieza.alt}` : titulo}</span>
          <small>
            {i + 1} / {total}
            {caso && i === 0 && ' · deslizá para ver las piezas'}
          </small>
        </span>
        <a className="btn" href={enlaceWhatsapp(mensaje)} target="_blank" rel="noopener" onClick={() => registrarContacto('lightbox', titulo)}>
          <IconoChat />
          {textoBoton}
        </a>
      </div>
    </div>
  )
}

function Vista({ trabajo: t }: { trabajo: Trabajo }) {
  if (t.tipo === 'nota')
    return (
      <div className="csd">
        <small>{t.medio}</small>
        <h3>{t.titulo}</h3>
        <p className="dsc">{t.resumen}</p>
        <a className="btn lk" href={t.url} target="_blank" rel="noopener">{t.boton} ↗</a>
      </div>
    )
  if (t.tipo === 'youtube')
    return (
      <iframe
        className={t.vertical ? 'vertical' : undefined}
        src={`https://www.youtube-nocookie.com/embed/${t.youtube}?autoplay=1&rel=0`}
        title={t.titulo}
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    )
  if (t.tipo === 'drive') {
    // Primero el archivo original; si no se puede, la copia del sitio o el reproductor de Drive
    const portada = foto(enlaceDeDrive(t.drive), 1920)
    const reproductor = <iframe src={`https://drive.google.com/file/d/${t.drive}/preview`} title={t.titulo} allow="autoplay; fullscreen" allowFullScreen />
    const alternativa = t.respaldo ? <Video src={t.respaldo} portada={foto(t.src)} titulo={t.titulo} respaldo={reproductor} /> : reproductor
    const original = videoOriginal(t.drive)
    if (!original) return alternativa
    return <Video src={original} portada={portada} titulo={t.titulo} respaldo={alternativa} />
  }
  if (t.tipo === 'video' && t.video) return <Video src={t.video} portada={foto(t.src)} titulo={t.titulo} respaldo={<img src={foto(t.src)} alt={t.titulo} />} />
  return <Img src={t.src} alt={t.titulo} ancho={1600} />
}

function Video({ src, portada, titulo, respaldo }: { src: string; portada: string; titulo: string; respaldo: React.ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [fallo, setFallo] = useState(false)

  useEffect(() => {
    const v = ref.current
    // si el navegador no deja reproducir con sonido, arranca silenciado
    v?.play().catch(() => {
      v.muted = true
      v.play().catch(() => {})
    })
  }, [])

  if (fallo) return respaldo
  return <video ref={ref} src={src} poster={portada} controls playsInline loop aria-label={titulo} onError={() => setFallo(true)} />
}
