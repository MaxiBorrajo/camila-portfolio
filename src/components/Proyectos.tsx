import type { CSSProperties } from 'react'
import { useContenido } from '../data/contenido'
import type { Abrible, Proyecto, Trabajo } from '../data/tipos'
import { Img } from './Img'

function abribles({ abre }: Proyecto, trabajos: Trabajo[]): Abrible[] {
  if (abre.tipo === 'caso') return [{ tipo: 'caso', caso: abre.caso }]
  return abre.ids.flatMap((id) => trabajos.filter((t) => t.id === id).map((trabajo) => ({ tipo: 'trabajo' as const, trabajo })))
}

export function Proyectos({ onAbrir }: { onAbrir: (lista: Abrible[]) => void }) {
  const { proyectos, trabajos } = useContenido()
  const abrir = (p: Proyecto) => {
    const lista = abribles(p, trabajos)
    if (lista.length) onAbrir(lista)
  }

  return (
    <section className="sec" id="proyectos">
      <h2>Proyectos</h2>
      <div className="pros">
        {proyectos.map((p, n) => (
          <article key={p.id} className="pro" style={{ '--muestra': p.color.hex } as CSSProperties}>
            <button type="button" className="pro-fotos" aria-label={`${p.boton}: ${p.titulo}`} onClick={() => abrir(p)}>
              {p.fotos.filter(Boolean).map((f, i) => <Img key={`${i}-${f}`} src={f} alt="" />)}
            </button>
            <div className="pro-txt">
              <small>{String(n + 1).padStart(2, '0')} · {p.etiqueta}</small>
              <h3>{p.titulo}</h3>
              {p.cifra && (
                <p className="cifra"><strong>{p.cifra.valor}</strong> <span>{p.cifra.texto}</span></p>
              )}
              <dl>
                {p.puntos.map((x, i) => (
                  <div key={i}>
                    <dt>{x.nombre}</dt>
                    <dd>{x.texto}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" className="btn ghost" onClick={() => abrir(p)}>{p.boton}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
