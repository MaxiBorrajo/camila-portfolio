import { useState, type ImgHTMLAttributes } from 'react'
import { foto } from '../data/drive'

/** Imagen desde Drive; si Drive falla, usa la copia de public/media */
export function Img({ src, ancho = 900, ...resto }: ImgHTMLAttributes<HTMLImageElement> & { src: string; ancho?: number }) {
  const [local, setLocal] = useState(false)
  return <img loading="lazy" decoding="async" {...resto} src={local ? src : foto(src, ancho)} onError={() => setLocal(true)} />
}
