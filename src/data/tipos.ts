export type Categoria = 'foto' | 'drone' | 'video' | 'notas' | 'redes' | 'resultados'

interface Base {
  id: string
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
  | (Media & {
      tipo: 'drive'
      drive: string
      /** Copia en el sitio, por si Drive no responde */
      respaldo?: string
    })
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
  titulo: string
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

export interface Proyecto {
  id: string
  etiqueta: string
  titulo: string
  cifra?: { valor: string; texto: string }
  /** Color del proyecto (diseño Cuaderno) */
  color: { hex: string }
  puntos: { nombre: string; texto: string }[]
  fotos: string[]
  boton: string
  /** Qué se abre al tocarlo: piezas del Archivo (por id) o el detalle de un caso */
  abre: { tipo: 'piezas'; ids: string[] } | { tipo: 'caso'; caso: Caso }
}

/** Todo lo que se edita desde el admin */
export interface Contenido {
  hero: {
    /** Id de un video de Drive; sin él se usa el video del sitio */
    drive?: string
  }
  trabajos: Trabajo[]
  proyectos: Proyecto[]
}

/** Lo que se puede abrir en grande */
export type Abrible = { tipo: 'trabajo'; trabajo: Trabajo } | { tipo: 'caso'; caso: Caso }
