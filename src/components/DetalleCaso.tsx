import type { Caso, Momento } from '../data/tipos'

function Dato({ dato, className }: { dato: Momento; className?: string }) {
  return (
    <div className={className}>
      <i>{dato.etiqueta}</i>
      <b>{dato.valor}</b>
      <span>{dato.texto}</span>
    </div>
  )
}

export function DetalleCaso({ detalle: d }: Caso) {
  return (
    <div className="csd">
      <small>{d.rubro}</small>
      <h3>{d.titulo}</h3>
      <p className="h">{d.bajada}</p>
      <div className="ba">
        <Dato dato={d.antes} />
        <div className="ar" aria-hidden="true">→</div>
        <Dato dato={d.despues} className="af" />
      </div>
      {d.metricas && (
        <div className="kp">
          {d.metricas.map((m) => (
            <div key={m.texto}>
              <b>{m.valor}</b>
              <em>{m.variacion}</em>
              <span>{m.texto}</span>
            </div>
          ))}
        </div>
      )}
      <p className="fuente">{d.fuente}</p>
    </div>
  )
}
