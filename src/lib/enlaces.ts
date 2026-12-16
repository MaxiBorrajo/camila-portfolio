import { claveDrive } from './config'

/** Id estable a partir de un título (contenido inicial) */
export const aId = (texto: string) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function url(enlace: string) {
  try {
    const u = new URL(enlace.trim())
    return u.protocol === 'https:' || u.protocol === 'http:' ? u : null
  } catch {
    return null
  }
}

/** Id del archivo a partir de un enlace de compartir de Drive */
export function idDeDrive(enlace: string): string | null {
  const u = url(enlace)
  if (!u || u.hostname !== 'drive.google.com') return null
  const id = u.pathname.match(/\/file\/d\/([\w-]+)/)?.[1] ?? u.searchParams.get('id')
  return id && /^[\w-]+$/.test(id) ? id : null
}

export const enlaceDeDrive = (id: string) => `https://drive.google.com/file/d/${id}/view`

/** El archivo original, tal como se subió (máxima calidad); null sin clave de Google */
export const videoOriginal = (id: string) =>
  claveDrive ? `https://www.googleapis.com/drive/v3/files/${id}?alt=media&key=${claveDrive}` : null
