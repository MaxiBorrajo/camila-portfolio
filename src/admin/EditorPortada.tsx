import { useState } from 'react'
import { Img } from '../components/Img'
import type { Contenido } from '../data/tipos'
import { enlaceDeDrive, idDeDrive } from '../lib/enlaces'
import { Campo } from './Campo'
import { probarVideo } from './pieza'

export function EditorPortada({ hero, onCambio }: { hero: Contenido['hero']; onCambio: (h: Contenido['hero']) => void }) {
  const [enlace, setEnlace] = useState(hero.drive ? enlaceDeDrive(hero.drive) : '')
  const [error, setError] = useState('')
  const id = idDeDrive(enlace)

  const usar = async () => {
    setError('')
    try {
      await probarVideo(id!)
      onCambio({ drive: id! })
    } catch (motivo) {
      setError((motivo as Error).message)
    }
  }

  return (
    <section>
      <h2>Video de portada</h2>
      <p>{hero.drive ? 'Ahora se usa este video de Drive:' : 'Ahora se usa el video original del sitio.'}</p>
      {hero.drive && <Img className="previa" src={enlaceDeDrive(hero.drive)} alt="Video elegido" />}
      <Campo etiqueta="Enlace de Drive" valor={enlace} onCambio={setEnlace}
        ayuda={enlace && !id ? 'Ese no es un enlace de Drive.' : 'Usá un clip corto y horizontal: se descarga entero en cada visita, con su calidad original.'} />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="fila">
        <button type="button" className="btn" disabled={!id || id === hero.drive} onClick={usar}>Usar este video</button>
        {hero.drive && (
          <button type="button" className="btn ghost" onClick={() => { onCambio({}); setEnlace('') }}>Volver al video original</button>
        )}
      </div>
    </section>
  )
}
