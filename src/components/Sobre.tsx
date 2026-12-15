import { rasgos, sitio } from '../data/sitio'
import { Img } from './Img'

export function Sobre() {
  return (
    <section className="sec sobre" id="sobre">
      <Img className="retrato" src={sitio.foto} alt={sitio.nombre} />
      <div>
        <h2>Sobre mí</h2>
        <p className="mano">Lo que me define</p>
        <ul>
          {rasgos.map((r) => (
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
