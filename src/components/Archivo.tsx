import { useState, type CSSProperties } from 'react'
import { filtros } from '../data/sitio'
import { useContenido } from '../data/contenido'
import type { Abrible, Categoria } from '../data/tipos'
import { Img } from './Img'

const DE_A = 12

export function Archivo({ onAbrir }: { onAbrir: (lista: Abrible[], indice: number) => void }) {
  const [filtro, setFiltro] = useState<Categoria | 'todo'>('todo')
  const [cuantos, setCuantos] = useState(DE_A)
  const { trabajos } = useContenido()
  const coinciden = trabajos.filter((t) => filtro === 'todo' || t.categorias.includes(filtro))
  const lista: Abrible[] = coinciden.map((trabajo) => ({ tipo: 'trabajo', trabajo }))

  return (
    <section className="sec" id="archivo">
      <h2>Archivo</h2>
      <nav className="chips" aria-label="Filtrar archivo">
        {filtros.map((f) => (
          <button key={f.id} type="button" aria-pressed={f.id === filtro} style={{ '--muestra': f.color } as CSSProperties} onClick={() => { setFiltro(f.id); setCuantos(DE_A) }}>
            <i />{f.texto}
          </button>
        ))}
      </nav>
      <div className="gal">
        {coinciden.slice(0, cuantos).map((t, i) => (
          <button key={t.id} type="button" className={`t ${t.tipo}`} onClick={() => onAbrir(lista, i)}>
            {t.tipo === 'nota' ? (
              <span className="nota-in">
                <small>{t.medio}</small>
                <strong>{t.destacado ?? t.titulo}</strong>
                <em>{t.boton} ↗</em>
              </span>
            ) : (
              <>
                <Img src={t.src} alt={t.titulo} width={t.ancho} height={t.alto} ancho={600} />
                <b>{t.tipo !== 'imagen' && '▶ '}{t.titulo}</b>
              </>
            )}
          </button>
        ))}
      </div>
      {cuantos < coinciden.length && (
        <button type="button" className="btn ghost mas" onClick={() => setCuantos(cuantos + DE_A)}>
          Ver más ({coinciden.length - cuantos})
        </button>
      )}
    </section>
  )
}
