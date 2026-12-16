import type { Categoria } from './tipos'

export const sitio = {
  nombre: 'Camila Borrajo',
  /** Poner en false cuando ya esté elegido el diseño (y fijar ese diseño abajo) */
  mostrarSelector: false,
  disenoInicial: 'cuaderno' as 'diario' | 'jardin' | 'visor' | 'cuaderno',
  titular: 'Miro de cerca y desde arriba para contar tu historia.',
  bajada: 'Redes, fotografía, video y drone. Planifico, grabo, edito y publico.',
  heroFotos: ['media/camila.jpg', 'media/foto-18-lago-de-aguas-cristalinas.jpg', 'media/foto-32-egreso-humo-rosa.jpg'],
  heroVideo: 'media/drone-v33-cabanas-recorrido.mp4',
  heroPortada: 'media/drone-02-cabanas-vistas-desde-el-aire.jpg',
  /** Hero del diseño Cuaderno: la casona queda al centro, lejos de la nota de papel */
  heroVideoCuaderno: 'media/drone-v04-estancia-la-dora.mp4',
  heroPortadaCuaderno: 'media/drone-hero-estancia-la-dora.jpg',
  foto: 'media/camila.jpg',
  cierre: '¿Contamos lo tuyo?',
  instagram: 'byborrajo',
  whatsapp: '5491154091703',
  /** Sticker "Ahora estoy aprendiendo" del diseño Cuaderno. Vacío = no se muestra. */
  aprendiendo: 'Profesorado en Comunicación',
  /** Frase de "Sobre mí" en el diseño Cuaderno */
  sensibilidad: 'Veo lo que otros no ven, y por eso conecto con las personas.',
}

export const rasgos = [
  { nombre: 'Lectura', texto: 'Leo para encontrar las palabras justas, también las de un guion.' },
  { nombre: 'Fe', texto: 'Parte de quién soy y de las historias que elijo acompañar.' },
  { nombre: 'Naturaleza', texto: 'La luz, el verde, el agua: mi lugar favorito para mirar.' },
  { nombre: 'Creatividad', texto: 'Pensar la idea antes de apretar el botón.' },
]

/** Rasgos de "Sobre mí" en el diseño Cuaderno */
export const rasgosCuaderno = [
  { nombre: 'Multipotencial', texto: 'No me quedo con una sola cosa: redes, foto, video, drone y notas se mezclan en mi trabajo.' },
  { nombre: 'Siempre aprendiendo', texto: 'Siempre estoy estudiando algo nuevo, y lo relaciono con todo lo que ya sé.' },
  { nombre: 'Ojo de fotógrafa', texto: 'Recuerdo las cosas por sus colores, veo patrones en todos lados y encuadro la foto mientras camino.' },
  { nombre: 'Libros, series y películas', texto: 'Leo, miro series y películas: ahí también aprendo a contar historias.' },
]

export const servicios = ['Redes sociales', 'Fotografía', 'Video y edición', 'Drone', 'Notas']

/** `color`: muestra de cada filtro en el diseño Cuaderno */
export const filtros: { id: Categoria | 'todo'; texto: string; color: string }[] = [
  { id: 'todo', texto: 'Todo', color: '#7A1F33' },
  { id: 'foto', texto: 'Fotos', color: '#2F5F8A' },
  { id: 'drone', texto: 'Drone', color: '#1F6B55' },
  { id: 'video', texto: 'Video', color: '#8A5A1E' },
  { id: 'redes', texto: 'Redes', color: '#A04560' },
  { id: 'notas', texto: 'Notas', color: '#5E4B8B' },
]

export const mensajes = {
  flotante: 'Hola Cami! Vi tu portfolio y quiero pedir un presupuesto.',
  trabajo: (titulo: string) => `Hola Cami! Vi "${titulo}" en tu portfolio y quiero algo así.`,
  nota: 'Hola Cami! Vi tus notas publicadas y quiero que escribas para mi proyecto.',
  caso: (titulo: string) => `Hola Cami! Vi el ${titulo.replace('Caso ', 'caso de ')} y quiero resultados así en mis redes.`,
}
