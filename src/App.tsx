import { lazy, Suspense, useEffect, useState } from 'react'
import { Archivo } from './components/Archivo'
import { Cierre } from './components/Cierre'
import { DeCercaYArriba } from './components/DeCercaYArriba'
import { Hero } from './components/Hero'
import { Lightbox } from './components/Lightbox'
import { Proyectos } from './components/Proyectos'
import { Selector, disenoGuardado, type Diseno } from './components/Selector'
import { Sobre } from './components/Sobre'
import { ContextoContenido, useCargarContenido } from './data/contenido'
import { sitio } from './data/sitio'
import type { Abrible } from './data/tipos'

// El admin (y Firebase) solo se descargan al entrar en #admin
const Admin = lazy(() => import('./admin/Admin'))
const enAdmin = () => location.hash === '#admin'

export default function App() {
  const [admin, setAdmin] = useState(enAdmin)

  useEffect(() => {
    const cambio = () => setAdmin(enAdmin())
    addEventListener('hashchange', cambio)
    return () => removeEventListener('hashchange', cambio)
  }, [])

  return admin ? (
    <Suspense fallback={null}>
      <Admin />
    </Suspense>
  ) : (
    <Portfolio />
  )
}

function Portfolio() {
  const [diseno, setDiseno] = useState<Diseno>(disenoGuardado)
  const [abierto, setAbierto] = useState<{ lista: Abrible[]; indice: number } | null>(null)
  const abrir = (lista: Abrible[], indice = 0) => setAbierto({ lista, indice })
  const contenido = useCargarContenido()
  const listo = contenido !== null

  useEffect(() => {
    document.documentElement.dataset.d = diseno
  }, [diseno])

  // Si la dirección apunta a una sección, ir ahí cuando el contenido ya está
  useEffect(() => {
    if (listo && location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [listo])

  if (!contenido) return null

  return (
    <ContextoContenido value={contenido}>
      <header className="top">
        <a className="logo" href="#">{sitio.nombre}</a>
        <nav>
          <a href="#proyectos">Proyectos</a>
          <a href="#sobre">Sobre mí</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>
      <main>
        <Hero diseno={diseno} />
        <Proyectos onAbrir={abrir} />
        {diseno === 'cuaderno' && <DeCercaYArriba />}
        <Sobre diseno={diseno} />
        <Archivo onAbrir={abrir} />
      </main>
      <Cierre />
      {sitio.mostrarSelector && <Selector actual={diseno} onCambio={setDiseno} />}
      {abierto && <Lightbox {...abierto} onCerrar={() => setAbierto(null)} />}
    </ContextoContenido>
  )
}
