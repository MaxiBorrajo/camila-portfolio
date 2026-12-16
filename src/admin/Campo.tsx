import { Img } from '../components/Img'

interface Props {
  etiqueta: string
  valor: string
  onCambio: (valor: string) => void
  largo?: boolean
  ayuda?: string
}

export function Campo({ etiqueta, valor, onCambio, largo, ayuda }: Props) {
  return (
    <label className="campo">
      <span>{etiqueta}</span>
      {largo ? (
        <textarea rows={3} value={valor} onChange={(e) => onCambio(e.target.value)} />
      ) : (
        <input value={valor} onChange={(e) => onCambio(e.target.value)} />
      )}
      {ayuda && <small>{ayuda}</small>}
    </label>
  )
}

/** Campo de enlace a una imagen, con vista previa */
export function CampoImagen(props: Omit<Props, 'largo'>) {
  return (
    <div className="campo-img">
      {props.valor ? <Img key={props.valor} src={props.valor} alt="Vista previa" ancho={200} /> : <i />}
      <Campo {...props} />
    </div>
  )
}

/** Devuelve la lista con el elemento i corrido un lugar */
export function mover<T>(lista: T[], i: number, paso: -1 | 1) {
  const copia = [...lista]
  const j = i + paso
  if (j >= 0 && j < copia.length) [copia[i], copia[j]] = [copia[j], copia[i]]
  return copia
}
