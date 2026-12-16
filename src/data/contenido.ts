import { createContext, useContext, useEffect, useState } from 'react'
import { configurado, firebase } from '../lib/config'
import { proyectos } from './proyectos'
import type { Contenido } from './tipos'
import { trabajos } from './trabajos'

/** Lo que está escrito en el código: se usa hasta el primer guardado, o si Firebase falla */
export const contenidoInicial: Contenido = { hero: {}, trabajos, proyectos }

export const ContextoContenido = createContext<Contenido>(contenidoInicial)
export const useContenido = () => useContext(ContextoContenido)

const CLAVE = 'contenido'
const ESPERA = 2000

export function leerJson(json: string | undefined): Contenido | null {
  try {
    const c = JSON.parse(json ?? '') as Contenido
    return Array.isArray(c.trabajos) && Array.isArray(c.proyectos) ? { ...c, hero: c.hero ?? {} } : null
  } catch {
    return null
  }
}

export function recordar(json: string | null) {
  try {
    if (json) localStorage.setItem(CLAVE, json)
    else localStorage.removeItem(CLAVE)
  } catch {
    // sin almacenamiento, se pide cada vez
  }
}

function recordado() {
  try {
    return leerJson(localStorage.getItem(CLAVE) ?? undefined)
  } catch {
    return null
  }
}

/** Lectura pública por la API REST: los visitantes no descargan el SDK de Firebase */
async function pedir(): Promise<Contenido | null> {
  const { projectId, apiKey } = firebase
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/contenido/sitio?key=${apiKey}`, { cache: 'no-store' })
  if (r.status === 404) {
    recordar(null)
    return contenidoInicial
  }
  if (!r.ok) return null
  const json: string | undefined = (await r.json()).fields?.json?.stringValue
  const contenido = leerJson(json)
  if (contenido) recordar(json!)
  return contenido
}

/** null mientras no hay nada para mostrar (como mucho, ESPERA milisegundos) */
export function useCargarContenido(): Contenido | null {
  const [contenido, setContenido] = useState<Contenido | null>(() => (configurado ? recordado() : contenidoInicial))

  useEffect(() => {
    if (!configurado) return
    const usarInicial = () => setContenido((c) => c ?? contenidoInicial)
    const reloj = setTimeout(usarInicial, ESPERA)
    pedir()
      .then((c) => (c ? setContenido(c) : usarInicial()))
      .catch(usarInicial)
    return () => clearTimeout(reloj)
  }, [])

  return contenido
}
