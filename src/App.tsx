import { useEffect, useState } from 'react'
import { Archivo } from './components/Archivo'
import { Cierre } from './components/Cierre'
import { DeCercaYArriba } from './components/DeCercaYArriba'
import { Hero } from './components/Hero'
import { Lightbox } from './components/Lightbox'
import { Proyectos } from './components/Proyectos'
import { Selector, disenoGuardado, type Diseno } from './components/Selector'
import { Sobre } from './components/Sobre'
import { sitio } from './data/sitio'
import type { Abrible } from './data/tipos'

export default function App() {
  const [diseno, setDiseno] = useState<Diseno>(disenoGuardado)
  const [abierto, setAbierto] = useState<{ lista: Abrible[]; indice: number } | null>(null)
  const abrir = (lista: Abrible[], indice = 0) => setAbierto({ lista, indice })

  useEffect(() => {
    document.documentElement.dataset.d = diseno
  }, [diseno])

  return (
    <>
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
    </>
  )
}
