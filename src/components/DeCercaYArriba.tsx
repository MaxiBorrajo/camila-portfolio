import { useState, type CSSProperties } from 'react'
import { Img } from './Img'

/** Una misma escena de cerca y desde el drone, con un control para pasar de una a otra */
export function DeCercaYArriba() {
  const [v, setV] = useState(50)
  return (
    <section className="sec cerca" id="cerca">
      <h2>De cerca y desde arriba</h2>
      <p className="mano">Las cabañas, a ras del suelo y desde el drone</p>
      <div className="cerca-v" style={{ '--v': `${v}%` } as CSSProperties}>
        <div>
          <Img src="media/drone-02-cabanas-vistas-desde-el-aire.jpg" alt="Cabañas vistas desde el aire" ancho={1300} />
          <Img className="cerca-c" src="media/foto-03-cabana-los-olivillos.jpg" alt="Cabaña Los Olivillos vista de cerca" ancho={1300} />
          <span className="etq izq">De cerca</span>
          <span className="etq der">Desde arriba</span>
          <span className="asa" aria-hidden="true" />
        </div>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Pasar de la mirada de cerca a la de arriba" />
      </div>
    </section>
  )
}
