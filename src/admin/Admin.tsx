import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { contenidoInicial, leerJson, recordar } from '../data/contenido'
import { sitio } from '../data/sitio'
import type { Contenido } from '../data/tipos'
import { configurado } from '../lib/config'
import './admin.css'
import { EditorArchivo } from './EditorArchivo'
import { EditorPortada } from './EditorPortada'
import { EditorProyectos } from './EditorProyectos'
import { problemas } from './imagenes'

// Firebase se inicia recién acá: sin las variables de entorno fallaría al importarse
const cargarFirebase = () => import('../lib/firebase')

export default function Admin() {
  useEffect(() => {
    document.documentElement.dataset.d = sitio.disenoInicial
  }, [])

  return (
    <main className="adm">
      <header>
        <h1>Admin</h1>
        <a href="./" target="_blank">Ver el sitio ↗</a>
      </header>
      {configurado ? <Sesion /> : <p>Falta configurar Firebase: completá las variables <code>VITE_FIREBASE_*</code> (ver README).</p>}
    </main>
  )
}

type Estado =
  | { paso: 'cargando' }
  | { paso: 'ingresar' }
  | { paso: 'sin-permiso'; usuario: User }
  | { paso: 'error'; mensaje: string }
  | { paso: 'editar'; version: number; contenido: Contenido }

const salir = () => cargarFirebase().then((f) => signOut(f.auth))

function Sesion() {
  const [estado, setEstado] = useState<Estado>({ paso: 'cargando' })

  useEffect(() => {
    let cortar = () => {}
    let desmontado = false
    cargarFirebase().then((f) => {
      if (desmontado) return
      cortar = onAuthStateChanged(f.auth, async (usuario) => {
        if (!usuario) return setEstado({ paso: 'ingresar' })
        setEstado({ paso: 'cargando' })
        try {
          if (!(await f.esAdmin(usuario.uid))) return setEstado({ paso: 'sin-permiso', usuario })
          const guardado = await f.leer()
          const contenido = guardado ? leerJson(guardado.json) : contenidoInicial
          if (!contenido) return setEstado({ paso: 'error', mensaje: 'El contenido guardado en Firebase está dañado.' })
          setEstado({ paso: 'editar', version: guardado?.version ?? 0, contenido })
        } catch (e) {
          setEstado({ paso: 'error', mensaje: `No se pudo cargar (${(e as { code?: string }).code ?? (e as Error).message}). Revisá las reglas de Firestore.` })
        }
      })
    })
    return () => {
      desmontado = true
      cortar()
    }
  }, [])

  switch (estado.paso) {
    case 'cargando':
      return <p>Cargando…</p>
    case 'ingresar':
      return <Ingreso />
    case 'sin-permiso':
      return (
        <>
          <p>Este usuario todavía no puede editar. En Firestore, creá el documento <code>admins/{estado.usuario.uid}</code> y recargá la página.</p>
          <button type="button" className="btn ghost" onClick={salir}>Salir</button>
        </>
      )
    case 'error':
      return (
        <>
          <p className="error">{estado.mensaje}</p>
          <button type="button" className="btn ghost" onClick={salir}>Salir</button>
        </>
      )
    case 'editar':
      return <Editor version={estado.version} inicial={estado.contenido} />
  }
}

function Ingreso() {
  const [email, setEmail] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')

  const entrar = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const f = await cargarFirebase()
    await signInWithEmailAndPassword(f.auth, email, clave).catch(() => setError('No se pudo entrar. Revisá el email y la contraseña.'))
  }

  return (
    <form className="ficha" onSubmit={entrar}>
      <label className="campo">
        <span>Email</span>
        <input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="campo">
        <span>Contraseña</span>
        <input type="password" autoComplete="current-password" required value={clave} onChange={(e) => setClave(e.target.value)} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="btn">Entrar</button>
    </form>
  )
}

const PESTANAS = ['Portada', 'Proyectos', 'Archivo'] as const

function Editor({ version: versionInicial, inicial }: { version: number; inicial: Contenido }) {
  const [version, setVersion] = useState(versionInicial)
  const [guardado, setGuardado] = useState(inicial)
  const [contenido, setContenido] = useState(inicial)
  const [pestana, setPestana] = useState<(typeof PESTANAS)[number]>('Portada')
  const [guardando, setGuardando] = useState(false)
  const [errores, setErrores] = useState<string[]>([])
  const cambiado = contenido !== guardado
  // La primera vez hay que poder guardar el contenido inicial sin tocar nada
  const sePuedeGuardar = cambiado || version === 0
  const cambiar = (cambio: Partial<Contenido>) => setContenido((c) => ({ ...c, ...cambio }))

  useEffect(() => {
    if (!cambiado) return
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault()
    addEventListener('beforeunload', avisar)
    return () => removeEventListener('beforeunload', avisar)
  }, [cambiado])

  const guardar = async () => {
    setGuardando(true)
    setErrores([])
    const enviado = contenido
    try {
      const encontrados = await problemas(enviado, guardado)
      if (encontrados.length) return setErrores(encontrados)
      const f = await cargarFirebase()
      const json = JSON.stringify(enviado)
      setVersion(await f.guardar(version, json))
      setGuardado(enviado)
      recordar(json)
    } catch (e) {
      const { Conflicto } = await cargarFirebase()
      setErrores([
        e instanceof Conflicto
          ? 'Alguien guardó desde otra pestaña o dispositivo. Recargá la página y volvé a hacer el cambio.'
          : `No se pudo guardar (${(e as { code?: string }).code ?? (e as Error).message}).`,
      ])
    } finally {
      setGuardando(false)
    }
  }

  return (
    <>
      <nav className="chips" aria-label="Secciones">
        {PESTANAS.map((p) => (
          <button key={p} type="button" aria-pressed={p === pestana} onClick={() => setPestana(p)}>{p}</button>
        ))}
      </nav>
      {/* Las tres quedan montadas para no perder lo escrito al cambiar de pestaña */}
      <div hidden={pestana !== 'Portada'}><EditorPortada hero={contenido.hero} onCambio={(hero) => cambiar({ hero })} /></div>
      <div hidden={pestana !== 'Proyectos'}><EditorProyectos proyectos={contenido.proyectos} trabajos={contenido.trabajos} onCambio={(proyectos) => cambiar({ proyectos })} /></div>
      <div hidden={pestana !== 'Archivo'}><EditorArchivo contenido={contenido} onCambio={cambiar} /></div>

      <footer>
        {errores.length > 0 && <ul className="error" role="alert">{errores.map((e) => <li key={e}>{e}</li>)}</ul>}
        <span>{cambiado ? 'Hay cambios sin guardar' : version === 0 ? 'Todavía no se guardó nada en Firebase' : 'Todo guardado'}</span>
        <button type="button" className="btn" disabled={!sePuedeGuardar || guardando} onClick={guardar}>{guardando ? 'Guardando…' : 'Guardar'}</button>
        <button type="button" className="btn ghost" onClick={() => (!cambiado || confirm('Hay cambios sin guardar. ¿Salir igual?')) && salir()}>Salir</button>
      </footer>
    </>
  )
}
