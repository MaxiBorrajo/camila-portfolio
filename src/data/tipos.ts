export type Categoria = 'foto' | 'drone' | 'video' | 'notas' | 'redes' | 'resultados'

interface Base {
  titulo: string
  categorias: Categoria[]
}

interface Media extends Base {
  /** Imagen, o portada si es un video */
  src: string
  ancho: number
  alto: number
}

export type Trabajo =
  | (Media & { tipo: 'imagen' })
  | (Media & { tipo: 'video'; video?: string })
  | (Media & { tipo: 'drive'; drive: string })
  | (Media & { tipo: 'youtube'; youtube: string; vertical?: boolean })
  | (Base & {
      tipo: 'nota'
      medio: string
      resumen: string
      url: string
      boton: string
      /** Cifra grande que reemplaza al título en la tarjeta */
      destacado?: string
    })

export interface Momento {
  etiqueta: string
  valor: string
  texto: string
}

export interface Caso {
  id: string
  titulo: string
  cifra: string
  cifraTexto: string
  cuenta: string
  color: 'sol' | 'crema'
  categorias: Categoria[]
  piezas: { src: string; alt: string }[]
  detalle: {
    rubro: string
    titulo: string
    bajada: string
    antes: Momento
    despues: Momento
    metricas?: { valor: string; variacion: string; texto: string }[]
    fuente: string
  }
}

/** Lo que se puede abrir en grande */
export type Abrible = { tipo: 'trabajo'; trabajo: Trabajo } | { tipo: 'caso'; caso: Caso }
