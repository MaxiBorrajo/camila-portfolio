import type { Categoria } from './tipos'

export const sitio = {
  nombre: 'Camila Borrajo',
  /** Poner en false cuando ya esté elegido el diseño (y fijar ese diseño abajo) */
  mostrarSelector: true,
  disenoInicial: 'diario' as 'diario' | 'jardin' | 'visor',
  titular: 'Miro de cerca y desde arriba para contar tu historia.',
  bajada: 'Redes, fotografía, video y drone. Planifico, grabo, edito y publico.',
  heroFotos: ['media/camila.jpg', 'media/foto-18-lago-de-aguas-cristalinas.jpg', 'media/foto-32-egreso-humo-rosa.jpg'],
  heroVideo: 'media/drone-v33-cabanas-recorrido.mp4',
  heroPortada: 'media/drone-02-cabanas-vistas-desde-el-aire.jpg',
  foto: 'media/camila.jpg',
  cierre: '¿Contamos lo tuyo?',
  instagram: 'byborrajo',
  whatsapp: '5491154091703',
}

export const rasgos = [
  { nombre: 'Lectura', texto: 'Leo para encontrar las palabras justas, también las de un guion.' },
  { nombre: 'Fe', texto: 'Parte de quién soy y de las historias que elijo acompañar.' },
  { nombre: 'Naturaleza', texto: 'La luz, el verde, el agua: mi lugar favorito para mirar.' },
  { nombre: 'Creatividad', texto: 'Pensar la idea antes de apretar el botón.' },
]

export const servicios = ['Redes sociales', 'Fotografía', 'Video y edición', 'Drone', 'Notas']

export const filtros: { id: Categoria | 'todo'; texto: string }[] = [
  { id: 'todo', texto: 'Todo' },
  { id: 'foto', texto: 'Fotos' },
  { id: 'drone', texto: 'Drone' },
  { id: 'video', texto: 'Video' },
  { id: 'redes', texto: 'Redes' },
  { id: 'notas', texto: 'Notas' },
]

export const mensajes = {
  flotante: 'Hola Cami! Vi tu portfolio y quiero pedir un presupuesto.',
  trabajo: (titulo: string) => `Hola Cami! Vi "${titulo}" en tu portfolio y quiero algo así.`,
  nota: 'Hola Cami! Vi tus notas publicadas y quiero que escribas para mi proyecto.',
  caso: (titulo: string) => `Hola Cami! Vi el ${titulo.replace('Caso ', 'caso de ')} y quiero resultados así en mis redes.`,
}
