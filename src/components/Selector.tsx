import { sitio } from '../data/sitio'

const opciones = [
  { id: 'diario', texto: 'Diario' },
  { id: 'jardin', texto: 'Jardín' },
  { id: 'visor', texto: 'Visor' },
  { id: 'cuaderno', texto: 'Cuaderno' },
] as const

export type Diseno = (typeof opciones)[number]['id']

const valido = (x: string | null) => opciones.find((o) => o.id === x)?.id

/** Orden: ?diseno= en la dirección, lo último elegido, el inicial */
export function disenoGuardado(): Diseno {
  if (!sitio.mostrarSelector) return sitio.disenoInicial
  let guardado: string | null = null
  try {
    guardado = localStorage.getItem('diseno')
  } catch {
    // sin almacenamiento, se usa el inicial
  }
  return valido(new URLSearchParams(location.search).get('diseno')) ?? valido(guardado) ?? sitio.disenoInicial
}

export function Selector({ actual, onCambio }: { actual: Diseno; onCambio: (d: Diseno) => void }) {
  const elegir = (d: Diseno) => {
    onCambio(d)
    const url = new URL(location.href)
    url.searchParams.set('diseno', d)
    history.replaceState(null, '', url)
    try {
      localStorage.setItem('diseno', d)
    } catch {
      // no pasa nada
    }
  }
  return (
    <div className="selector" role="group" aria-label="Elegir diseño">
      <span>Diseño</span>
      {opciones.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === actual} onClick={() => elegir(o.id)}>
          {o.texto}
        </button>
      ))}
    </div>
  )
}
