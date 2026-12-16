import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { doc, getDoc, getFirestore, runTransaction } from 'firebase/firestore/lite'
import { firebase } from './config'

const app = initializeApp(firebase)
export const auth = getAuth(app)
const db = getFirestore(app)
const documento = doc(db, 'contenido', 'sitio')

export class Conflicto extends Error {}

export async function esAdmin(uid: string) {
  return (await getDoc(doc(db, 'admins', uid))).exists()
}

export async function leer() {
  const d = (await getDoc(documento)).data()
  return d ? { version: d.version as number, json: d.json as string } : null
}

/** Guarda solo si nadie guardó desde que se cargó esa versión */
export function guardar(version: number, json: string) {
  return runTransaction(db, async (t) => {
    const actual = (await t.get(documento)).data()?.version ?? 0
    if (actual !== version) throw new Conflicto()
    t.set(documento, { version: version + 1, json })
    return version + 1
  })
}
