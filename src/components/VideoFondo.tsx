import { useEffect, useRef, useState } from 'react'
import { enlaceDeDrive, videoOriginal } from '../lib/enlaces'
import { Img } from './Img'

/** Video de Drive de fondo del hero: mudo, en loop, sobre su miniatura */
export function VideoFondo({ id, suena }: { id: string; suena: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const [andando, setAndando] = useState(false)
  const original = videoOriginal(id)

  useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    v.play().catch(() => {})
  }, [suena])

  return (
    <div className="fondo-drive">
      <Img src={enlaceDeDrive(id)} alt="" loading="eager" ancho={1920} />
      {suena && original && (
        <video ref={video} className={andando ? 'on' : undefined} src={original} muted loop playsInline onPlaying={() => setAndando(true)} />
      )}
    </div>
  )
}
