import { rasgos, rasgosCuaderno, sitio } from '../data/sitio'
import { Img } from './Img'
import type { Diseno } from './Selector'

export function Sobre({ diseno }: { diseno: Diseno }) {
  const lista = diseno === 'cuaderno' ? rasgosCuaderno : rasgos
  return (
    <section className="sec sobre" id="sobre">
      <Img className="retrato" src={sitio.foto} alt={sitio.nombre} />
      <div>
        <h2>Sobre mí</h2>
        <p className="mano">Lo que me define</p>
        <p className="sensible">{sitio.sensibilidad}</p>
        <ul>
          {lista.map((r) => (
            <li key={r.nombre}>
              <h3>{r.nombre}</h3>
              <p>{r.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
