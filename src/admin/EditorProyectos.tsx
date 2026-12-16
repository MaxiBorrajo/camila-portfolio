import type { Caso, Momento, Proyecto, Trabajo } from '../data/tipos'
import { Campo, CampoImagen, mover } from './Campo'

const momento = (etiqueta: string): Momento => ({ etiqueta, valor: '', texto: '' })

const casoNuevo = (): Caso => ({
  titulo: '',
  piezas: [],
  detalle: { rubro: 'Caso real', titulo: '', bajada: '', antes: momento('Antes'), despues: momento('Después'), fuente: '' },
})

const proyectoNuevo = (): Proyecto => ({
  id: crypto.randomUUID(),
  etiqueta: '',
  titulo: '',
  color: { hex: '#7A1F33' },
  puntos: [{ nombre: 'El pedido', texto: '' }],
  fotos: ['', '', ''],
  boton: 'Ver más',
  abre: { tipo: 'piezas', ids: [] },
})

interface Props {
  proyectos: Proyecto[]
  trabajos: Trabajo[]
  onCambio: (p: Proyecto[]) => void
}

export function EditorProyectos({ proyectos, trabajos, onCambio }: Props) {
  return (
    <section>
      <h2>Proyectos</h2>
      {proyectos.map((p, i) => (
        <details key={p.id} className="item">
          <summary>
            <span>{i + 1}. {p.titulo || 'Proyecto sin título'}</span>
          </summary>
          <div className="fila">
            <button type="button" className="btn ghost" disabled={i === 0} onClick={() => onCambio(mover(proyectos, i, -1))}>↑ Subir</button>
            <button type="button" className="btn ghost" disabled={i === proyectos.length - 1} onClick={() => onCambio(mover(proyectos, i, 1))}>↓ Bajar</button>
            <button type="button" className="btn ghost peligro" onClick={() => confirm(`¿Borrar "${p.titulo}"?`) && onCambio(proyectos.filter((x) => x.id !== p.id))}>Borrar proyecto</button>
          </div>
          <Ficha proyecto={p} trabajos={trabajos} onCambio={(nuevo) => onCambio(proyectos.map((x) => (x.id === p.id ? nuevo : x)))} />
        </details>
      ))}
      <button type="button" className="btn" onClick={() => onCambio([...proyectos, proyectoNuevo()])}>+ Nuevo proyecto</button>
    </section>
  )
}

function Ficha({ proyecto: p, trabajos, onCambio }: { proyecto: Proyecto; trabajos: Trabajo[]; onCambio: (p: Proyecto) => void }) {
  const set = (cambio: Partial<Proyecto>) => onCambio({ ...p, ...cambio })
  const cifra = (cambio: Partial<NonNullable<Proyecto['cifra']>>) => {
    const c = { valor: '', texto: '', ...p.cifra, ...cambio }
    set({ cifra: c.valor || c.texto ? c : undefined })
  }
  const fotos = [0, 1, 2].map((n) => p.fotos[n] ?? '')

  return (
    <>
      <Campo etiqueta="Título" valor={p.titulo} onCambio={(titulo) => set({ titulo })} />
      <Campo etiqueta="Etiqueta (arriba del título)" valor={p.etiqueta} onCambio={(etiqueta) => set({ etiqueta })} />
      <label className="campo">
        <span>Color</span>
        <input type="color" value={p.color.hex} onChange={(e) => set({ color: { hex: e.target.value } })} />
      </label>
      <div className="dos">
        <Campo etiqueta="Cifra (opcional)" valor={p.cifra?.valor ?? ''} onCambio={(valor) => cifra({ valor })} />
        <Campo etiqueta="Texto de la cifra" valor={p.cifra?.texto ?? ''} onCambio={(texto) => cifra({ texto })} />
      </div>

      <h3>Puntos</h3>
      {p.puntos.map((x, n) => {
        const punto = (cambio: Partial<typeof x>) => set({ puntos: p.puntos.map((y, m) => (m === n ? { ...y, ...cambio } : y)) })
        return (
          <div key={n} className="grupo">
            <Campo etiqueta="Nombre" valor={x.nombre} onCambio={(nombre) => punto({ nombre })} />
            <Campo etiqueta="Texto" valor={x.texto} onCambio={(texto) => punto({ texto })} largo />
            <button type="button" className="quitar" onClick={() => set({ puntos: p.puntos.filter((_, m) => m !== n) })}>Quitar punto</button>
          </div>
        )
      })}
      <button type="button" className="btn ghost" onClick={() => set({ puntos: [...p.puntos, { nombre: '', texto: '' }] })}>+ Punto</button>

      <h3>Fotos de la tarjeta</h3>
      {fotos.map((f, n) => (
        <CampoImagen key={n} etiqueta={`Enlace de la foto ${n + 1}`} valor={f} onCambio={(v) => set({ fotos: fotos.map((y, m) => (m === n ? v.trim() : y)) })} />
      ))}

      <h3>Al tocar el proyecto</h3>
      <Campo etiqueta="Texto del botón" valor={p.boton} onCambio={(boton) => set({ boton })} />
      <label className="campo">
        <span>Qué se abre</span>
        <select value={p.abre.tipo} onChange={(e) => set({ abre: e.target.value === 'caso' ? { tipo: 'caso', caso: casoNuevo() } : { tipo: 'piezas', ids: [] } })}>
          <option value="piezas">Piezas del Archivo</option>
          <option value="caso">Un caso de redes (antes y después)</option>
        </select>
      </label>
      {p.abre.tipo === 'piezas' ? (
        <Piezas ids={p.abre.ids} trabajos={trabajos} onCambio={(ids) => set({ abre: { tipo: 'piezas', ids } })} />
      ) : (
        <FichaCaso caso={p.abre.caso} onCambio={(caso) => set({ abre: { tipo: 'caso', caso } })} />
      )}
    </>
  )
}

function Piezas({ ids, trabajos, onCambio }: { ids: string[]; trabajos: Trabajo[]; onCambio: (ids: string[]) => void }) {
  return (
    <div className="grupo">
      {ids.map((id, n) => (
        <div key={id} className="renglon">
          <span>{trabajos.find((t) => t.id === id)?.titulo ?? '(pieza borrada)'}</span>
          <button type="button" className="quitar" disabled={n === 0} onClick={() => onCambio(mover(ids, n, -1))}>↑</button>
          <button type="button" className="quitar" onClick={() => onCambio(ids.filter((x) => x !== id))}>Quitar</button>
        </div>
      ))}
      <select value="" aria-label="Agregar pieza" onChange={(e) => e.target.value && onCambio([...ids, e.target.value])}>
        <option value="">+ Agregar pieza del Archivo…</option>
        {trabajos.filter((t) => !ids.includes(t.id)).map((t) => <option key={t.id} value={t.id}>{t.titulo}</option>)}
      </select>
    </div>
  )
}

function FichaCaso({ caso, onCambio }: { caso: Caso; onCambio: (c: Caso) => void }) {
  const d = caso.detalle
  const detalle = (cambio: Partial<Caso['detalle']>) => onCambio({ ...caso, detalle: { ...d, ...cambio } })
  const metricas = d.metricas ?? []
  const setMetricas = (m: typeof metricas) => detalle({ metricas: m.length ? m : undefined })

  return (
    <div className="grupo">
      <Campo etiqueta="Nombre del caso" valor={caso.titulo} onCambio={(titulo) => onCambio({ ...caso, titulo })} />
      <Campo etiqueta="Rubro" valor={d.rubro} onCambio={(rubro) => detalle({ rubro })} />
      <Campo etiqueta="Título del detalle" valor={d.titulo} onCambio={(titulo) => detalle({ titulo })} />
      <Campo etiqueta="Bajada" valor={d.bajada} onCambio={(bajada) => detalle({ bajada })} />
      {(['antes', 'despues'] as const).map((k) => (
        <fieldset key={k} className="grupo">
          <legend>{k === 'antes' ? 'Antes' : 'Después'}</legend>
          <Campo etiqueta="Etiqueta" valor={d[k].etiqueta} onCambio={(etiqueta) => detalle({ [k]: { ...d[k], etiqueta } })} />
          <Campo etiqueta="Número" valor={d[k].valor} onCambio={(valor) => detalle({ [k]: { ...d[k], valor } })} />
          <Campo etiqueta="Texto" valor={d[k].texto} onCambio={(texto) => detalle({ [k]: { ...d[k], texto } })} />
        </fieldset>
      ))}

      <h3>Métricas (opcional)</h3>
      {metricas.map((m, n) => {
        const metrica = (cambio: Partial<typeof m>) => setMetricas(metricas.map((y, j) => (j === n ? { ...y, ...cambio } : y)))
        return (
          <div key={n} className="grupo">
            <Campo etiqueta="Número" valor={m.valor} onCambio={(valor) => metrica({ valor })} />
            <Campo etiqueta="Variación" valor={m.variacion} onCambio={(variacion) => metrica({ variacion })} />
            <Campo etiqueta="Texto" valor={m.texto} onCambio={(texto) => metrica({ texto })} />
            <button type="button" className="quitar" onClick={() => setMetricas(metricas.filter((_, j) => j !== n))}>Quitar métrica</button>
          </div>
        )
      })}
      <button type="button" className="btn ghost" onClick={() => setMetricas([...metricas, { valor: '', variacion: '', texto: '' }])}>+ Métrica</button>

      <Campo etiqueta="Fuente de los datos" valor={d.fuente} onCambio={(fuente) => detalle({ fuente })} />

      <h3>Imágenes del caso</h3>
      {caso.piezas.map((x, n) => {
        const pieza = (cambio: Partial<typeof x>) => onCambio({ ...caso, piezas: caso.piezas.map((y, j) => (j === n ? { ...y, ...cambio } : y)) })
        return (
          <div key={n} className="grupo">
            <CampoImagen etiqueta="Enlace de la imagen" valor={x.src} onCambio={(src) => pieza({ src: src.trim() })} />
            <Campo etiqueta="Descripción" valor={x.alt} onCambio={(alt) => pieza({ alt })} />
            <button type="button" className="quitar" onClick={() => onCambio({ ...caso, piezas: caso.piezas.filter((_, j) => j !== n) })}>Quitar imagen</button>
          </div>
        )
      })}
      <button type="button" className="btn ghost" onClick={() => onCambio({ ...caso, piezas: [...caso.piezas, { src: '', alt: '' }] })}>+ Imagen</button>
    </div>
  )
}
