import type { CSSProperties } from 'react'
import { proyectos } from '../data/proyectos'
import type { Abrible } from '../data/tipos'
import { Img } from './Img'

export function Proyectos({ onAbrir }: { onAbrir: (lista: Abrible[]) => void }) {
  return (
    <section className="sec" id="proyectos">
      <h2>Proyectos</h2>
      <div className="pros">
        {proyectos.map((p, n) => (
          <article key={p.id} className="pro" style={{ '--muestra': p.color.hex } as CSSProperties}>
            <button type="button" className="pro-fotos" aria-label={`${p.boton}: ${p.titulo}`} onClick={() => onAbrir(p.abre)}>
              {p.fotos.map((f) => <Img key={f} src={f} alt="" />)}
            </button>
            <div className="pro-txt">
              <span className="muestra"><i />{p.color.nombre}</span>
              <small>{String(n + 1).padStart(2, '0')} · {p.etiqueta}</small>
              <h3>{p.titulo}</h3>
              {p.cifra && (
                <p className="cifra"><strong>{p.cifra.valor}</strong> <span>{p.cifra.texto}</span></p>
              )}
              <dl>
                {p.puntos.map((x) => (
                  <div key={x.nombre}>
                    <dt>{x.nombre}</dt>
                    <dd>{x.texto}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" className="btn ghost" onClick={() => onAbrir(p.abre)}>{p.boton}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
