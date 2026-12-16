import { foto } from '../data/drive'
import type { Contenido } from '../data/tipos'

const valido = (src: string) => src.startsWith('https://') || src.startsWith('media/')

/** Carga la imagen para comprobar que el enlace sirve y medirla */
export function medir(src: string) {
  return new Promise<{ ancho: number; alto: number }>((listo, falla) => {
    const mal = () => falla(new Error(`No se pudo cargar la imagen: ${src || '(enlace vacío)'}. El enlace tiene que empezar con https:// y, si es de Drive, estar compartido con "cualquiera con el enlace".`))
    if (!valido(src)) return mal()
    const img = new Image()
    img.referrerPolicy = 'no-referrer'
    img.onload = () => listo({ ancho: img.naturalWidth, alto: img.naturalHeight })
    img.onerror = () => {
      // como en el sitio: si Drive falla, vale la copia de public/media
      if (src.startsWith('media/') && img.getAttribute('src') !== src) img.src = src
      else mal()
    }
    img.src = foto(src, 1600)
  })
}

const imagenesDeProyectos = (c: Contenido) =>
  c.proyectos.flatMap((p) => [...p.fotos, ...(p.abre.tipo === 'caso' ? p.abre.caso.piezas.map((x) => x.src) : [])])

/** Problemas que impiden guardar; las imágenes que ya estaban no se vuelven a probar */
export async function problemas(c: Contenido, anterior: Contenido): Promise<string[]> {
  const lista: string[] = []
  c.proyectos.forEach((p, n) => {
    const nombre = `Proyecto ${n + 1} (${p.titulo || 'sin título'})`
    if (!p.titulo.trim()) lista.push(`${nombre}: falta el título.`)
    if (!p.fotos.some(Boolean)) lista.push(`${nombre}: necesita al menos una foto.`)
    if (p.abre.tipo === 'piezas' && !p.abre.ids.length) lista.push(`${nombre}: elegí qué piezas del Archivo abre.`)
    if (p.abre.tipo === 'caso' && !p.abre.caso.titulo.trim()) lista.push(`${nombre}: el caso necesita un título.`)
  })
  const conocidas = new Set(imagenesDeProyectos(anterior))
  const nuevas = [...new Set(imagenesDeProyectos(c))].filter((src) => !conocidas.has(src))
  const pruebas = await Promise.allSettled(nuevas.filter(Boolean).map(medir))
  pruebas.forEach((r) => r.status === 'rejected' && lista.push((r.reason as Error).message))
  if (c.proyectos.some((p) => p.abre.tipo === 'caso' && p.abre.caso.piezas.some((x) => !x.src))) lista.push('Hay una pieza de un caso sin enlace.')
  return lista
}
