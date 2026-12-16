import type { Categoria, Trabajo } from '../data/tipos'
import { claveDrive } from '../lib/config'
import { enlaceDeDrive, idDeDrive } from '../lib/enlaces'
import { medir } from './imagenes'

/** Lo que se escribe en el formulario de una pieza del Archivo */
export interface Borrador {
  tipo: 'imagen' | 'video' | 'nota'
  titulo: string
  categorias: Categoria[]
  imagen: string
  video: string
  medio: string
  resumen: string
  url: string
  boton: string
  destacado: string
}

const vacio: Borrador = { tipo: 'imagen', titulo: '', categorias: ['foto'], imagen: '', video: '', medio: '', resumen: '', url: '', boton: 'Leer la nota', destacado: '' }

export function borradorDe(t: Trabajo | null): Borrador {
  if (!t) return vacio
  const base = { ...vacio, titulo: t.titulo, categorias: t.categorias }
  if (t.tipo === 'nota') return { ...base, tipo: 'nota', medio: t.medio, resumen: t.resumen, url: t.url, boton: t.boton, destacado: t.destacado ?? '' }
  if (t.tipo === 'imagen') return { ...base, imagen: t.src }
  if (t.tipo === 'drive') return { ...base, tipo: 'video', video: enlaceDeDrive(t.drive), imagen: t.src === enlaceDeDrive(t.drive) ? '' : t.src }
  return { ...base, tipo: 'video', imagen: t.src }
}

/** Comprueba que el enlace sirva como video y devuelve su tamaño */
export async function probarVideo(id: string) {
  // la miniatura de Drive existe solo si el archivo está compartido, y tiene la proporción del video
  const medidas = await medir(enlaceDeDrive(id)).catch(() => {
    throw new Error('No se pudo abrir ese video. En Drive, compartilo con "cualquiera con el enlace" y esperá a que termine de procesarse.')
  })
  if (claveDrive) {
    const datos = await fetch(`https://www.googleapis.com/drive/v3/files/${id}?fields=mimeType&key=${claveDrive}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ mimeType: string }>) : null), () => null)
    if (datos && !datos.mimeType.startsWith('video/')) throw new Error('Ese enlace de Drive no es un video.')
  }
  return medidas
}

/** Convierte el formulario en una pieza; si algo está mal, lanza el motivo */
export async function armar(b: Borrador, anterior: Trabajo | null): Promise<Trabajo> {
  const id = anterior?.id ?? crypto.randomUUID()
  const titulo = b.titulo.trim()
  if (!titulo) throw new Error('Falta el título.')
  const comun = { id, titulo, categorias: b.categorias }

  if (b.tipo === 'nota') {
    if (!b.url.trim().startsWith('https://')) throw new Error('El enlace de la nota tiene que empezar con https://')
    const categorias: Categoria[] = b.categorias.includes('notas') ? b.categorias : ['notas', ...b.categorias]
    return { ...comun, categorias, tipo: 'nota', medio: b.medio, resumen: b.resumen, url: b.url.trim(), boton: b.boton || 'Leer la nota', destacado: b.destacado || undefined }
  }
  if (!b.categorias.length) throw new Error('Elegí al menos una categoría.')

  const imagen = b.imagen.trim()
  if (b.tipo === 'imagen') return { ...comun, tipo: 'imagen', src: imagen, ...(await medir(imagen)) }

  const previa = anterior && anterior.tipo !== 'nota' ? anterior.src : undefined
  const enlace = b.video.trim()
  // Un video que ya estaba se conserva si no se pega otro enlace
  const actual = anterior?.tipo === 'video' || anterior?.tipo === 'drive' || anterior?.tipo === 'youtube' ? anterior : null
  if (!enlace) {
    if (!actual || actual.tipo === 'drive') throw new Error('Falta el enlace de Drive del video.')
    if (imagen !== previa) await medir(imagen)
    return { ...actual, ...comun, src: imagen }
  }
  const drive = idDeDrive(enlace)
  if (!drive) throw new Error('El video tiene que ser un enlace de Drive.')
  if (actual?.tipo === 'drive' && actual.drive === drive) {
    if (imagen && imagen !== previa) await medir(imagen)
    return { ...actual, ...comun, src: imagen || enlaceDeDrive(drive) }
  }
  const medidas = await probarVideo(drive)
  // la portada del video anterior no sirve para el nuevo
  const src = imagen && imagen !== previa ? imagen : enlaceDeDrive(drive)
  if (src === imagen) await medir(imagen)
  return { ...comun, tipo: 'drive', drive, src, ...medidas }
}
