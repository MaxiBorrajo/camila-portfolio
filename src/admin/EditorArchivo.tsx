import { useState } from 'react'
import { Img } from '../components/Img'
import { filtros } from '../data/sitio'
import type { Categoria, Contenido, Trabajo } from '../data/tipos'
import { Campo, CampoImagen } from './Campo'
import { armar, borradorDe, type Borrador } from './pieza'

interface Props {
  contenido: Contenido
  onCambio: (cambio: Partial<Contenido>) => void
}

const TIPOS: Record<Trabajo['tipo'], string> = { imagen: 'Foto', video: 'Video', drive: 'Video', youtube: 'Video', nota: 'Nota' }

export function EditorArchivo({ contenido, onCambio }: Props) {
  const { trabajos, proyectos } = contenido
  /** null: cerrado; 'nueva'; o el id de la pieza que se edita */
  const [abierta, setAbierta] = useState<string | null>(null)
  const [busqueda, setBusqueda] = useState('')
  const coinciden = trabajos.filter((t) => t.titulo.toLowerCase().includes(busqueda.toLowerCase()))

  const listo = (t: Trabajo) => {
    // lo nuevo va primero, para que se vea sin tocar "Ver más"
    onCambio({ trabajos: abierta === 'nueva' ? [t, ...trabajos] : trabajos.map((x) => (x.id === t.id ? t : x)) })
    setAbierta(null)
  }

  const borrar = (t: Trabajo) => {
    const usan = proyectos.filter((p) => p.abre.tipo === 'piezas' && p.abre.ids.includes(t.id))
    const aviso = usan.length ? ` También se va a quitar de: ${usan.map((p) => p.titulo).join(', ')}.` : ''
    if (!confirm(`¿Borrar "${t.titulo}"?${aviso}`)) return
    onCambio({
      trabajos: trabajos.filter((x) => x.id !== t.id),
      proyectos: proyectos.map((p) => (p.abre.tipo === 'piezas' ? { ...p, abre: { tipo: 'piezas', ids: p.abre.ids.filter((id) => id !== t.id) } } : p)),
    })
  }

  return (
    <section>
      <h2>Archivo</h2>
      {abierta === 'nueva' ? (
        <Formulario anterior={null} onListo={listo} onCancelar={() => setAbierta(null)} />
      ) : (
        <button type="button" className="btn" onClick={() => setAbierta('nueva')}>+ Subir pieza</button>
      )}
      <Campo etiqueta="Buscar por título" valor={busqueda} onCambio={setBusqueda} />
      {coinciden.map((t) =>
        abierta === t.id ? (
          <Formulario key={t.id} anterior={t} onListo={listo} onCancelar={() => setAbierta(null)} />
        ) : (
          <div key={t.id} className="renglon item">
            {t.tipo === 'nota' ? <i /> : <Img src={t.src} alt="" ancho={120} />}
            <span>
              {t.titulo}
              <small>{TIPOS[t.tipo]}</small>
            </span>
            <button type="button" className="quitar" onClick={() => setAbierta(t.id)}>Editar</button>
            <button type="button" className="quitar peligro" onClick={() => borrar(t)}>Borrar</button>
          </div>
        ),
      )}
    </section>
  )
}

function Formulario({ anterior, onListo, onCancelar }: { anterior: Trabajo | null; onListo: (t: Trabajo) => void; onCancelar: () => void }) {
  const [b, setB] = useState(() => borradorDe(anterior))
  const [error, setError] = useState('')
  const [probando, setProbando] = useState(false)
  const set = (cambio: Partial<Borrador>) => setB({ ...b, ...cambio })
  const sinDrive = anterior?.tipo === 'video' || anterior?.tipo === 'youtube'

  const aceptar = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setProbando(true)
    try {
      onListo(await armar(b, anterior))
    } catch (motivo) {
      setError((motivo as Error).message)
      setProbando(false)
    }
  }

  const marcar = (c: Categoria) => set({ categorias: b.categorias.includes(c) ? b.categorias.filter((x) => x !== c) : [...b.categorias, c] })

  return (
    <form className="ficha" onSubmit={aceptar}>
      <label className="campo">
        <span>Tipo</span>
        <select value={b.tipo} disabled={!!anterior} onChange={(e) => {
          const tipo = e.target.value as Borrador['tipo']
          set({ tipo, categorias: [tipo === 'imagen' ? 'foto' : tipo === 'video' ? 'video' : 'notas'] })
        }}>
          <option value="imagen">Foto</option>
          <option value="video">Video (Drive)</option>
          <option value="nota">Nota</option>
        </select>
      </label>
      <Campo etiqueta="Título" valor={b.titulo} onCambio={(titulo) => set({ titulo })} />
      <fieldset className="checks">
        <legend>Categorías</legend>
        {filtros.filter((f) => f.id !== 'todo').map((f) => (
          <label key={f.id}>
            <input type="checkbox" checked={b.categorias.includes(f.id as Categoria)} onChange={() => marcar(f.id as Categoria)} />
            {f.texto}
          </label>
        ))}
      </fieldset>

      {b.tipo === 'imagen' && <CampoImagen etiqueta="Enlace de la foto" valor={b.imagen} onCambio={(imagen) => set({ imagen })} />}
      {b.tipo === 'video' && (
        <>
          <Campo etiqueta="Enlace de Drive del video" valor={b.video} onCambio={(video) => set({ video })}
            ayuda={sinDrive ? 'Este video no viene de Drive: dejalo vacío para conservarlo, o pegá el enlace del original.' : 'Se ve con la calidad original del archivo.'} />
          <CampoImagen etiqueta="Enlace de la portada (opcional)" valor={b.imagen} onCambio={(imagen) => set({ imagen })} ayuda="Si lo dejás vacío, se usa la miniatura de Drive." />
        </>
      )}
      {b.tipo === 'nota' && (
        <>
          <Campo etiqueta="Enlace de la nota" valor={b.url} onCambio={(url) => set({ url })} />
          <Campo etiqueta="Medio y fecha" valor={b.medio} onCambio={(medio) => set({ medio })} />
          <Campo etiqueta="Resumen" valor={b.resumen} onCambio={(resumen) => set({ resumen })} largo />
          <Campo etiqueta="Texto del botón" valor={b.boton} onCambio={(boton) => set({ boton })} />
          <Campo etiqueta="Cifra destacada (opcional)" valor={b.destacado} onCambio={(destacado) => set({ destacado })} />
        </>
      )}

      {error && <p className="error" role="alert">{error}</p>}
      <div className="fila">
        <button type="submit" className="btn" disabled={probando}>{probando ? 'Comprobando…' : 'Aceptar'}</button>
        <button type="button" className="btn ghost" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}
