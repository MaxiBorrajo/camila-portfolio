import { aId } from '../lib/enlaces'
import { casos } from './casos'
import type { Proyecto } from './tipos'

const piezas = (...titulos: string[]): Proyecto['abre'] => ({ tipo: 'piezas', ids: titulos.map(aId) })

// Contenido inicial: una vez guardado desde el admin, el sitio usa lo de Firebase.
export const proyectos: Proyecto[] = [
  {
    id: 'lader',
    color: { hex: '#7A1F33' },
    etiqueta: 'Pasantía en Lader · Redes',
    titulo: 'Lader Care, una cuenta desde cero',
    cifra: { valor: '0 → 2.817', texto: 'seguidores en tres meses' },
    puntos: [
      { nombre: 'El pedido', texto: 'Lader creó Lader Care, una unidad nueva de la agencia, y quería transmitir sus 10 años en el sector médico y estético.' },
      { nombre: 'Qué hice', texto: 'Planifiqué desde cero el calendario de los primeros tres meses de la cuenta.' },
      { nombre: 'Resultado', texto: '2.817 seguidores al 16/11/2026, según el perfil público de Instagram.' },
    ],
    fotos: ['media/redes-25-posts-para-lader-care.jpg', 'media/redes-26-posts-para-lader-care.jpg', 'media/redes-27-posts-para-lader-care.jpg'],
    boton: 'Ver el caso',
    abre: { tipo: 'caso', caso: casos.lader },
  },
  {
    id: 'naomi',
    color: { hex: '#A04560' },
    etiqueta: 'Cosmetóloga · Redes',
    titulo: 'Naomi se anima a la cámara',
    cifra: { valor: '+174%', texto: 'de alcance en no seguidores' },
    puntos: [
      { nombre: 'El pedido', texto: 'Mostrar más su trabajo como cosmetóloga y poder comunicarse.' },
      { nombre: 'Qué hice', texto: 'Contenido para sus redes: carruseles con las dudas frecuentes después de un tratamiento y videos.' },
      { nombre: 'Resultado', texto: 'Logramos más alcance, y hoy desarrolla sus videos con más soltura y confianza.' },
    ],
    fotos: ['media/redes-21-carrusel-de-instagram.jpg', 'media/redes-22-carrusel-de-instagram.jpg', 'media/redes-23-carrusel-de-instagram.jpg'],
    boton: 'Ver el caso',
    abre: { tipo: 'caso', caso: casos.naomi },
  },
  {
    id: 'pehuen',
    color: { hex: '#1F6B55' },
    etiqueta: 'Pehuen-Có · Drone',
    titulo: 'Cabañas contra el viento',
    puntos: [
      { nombre: 'El desafío', texto: 'Mis primeras tomas en la costa argentina, con mucho viento.' },
      { nombre: 'Qué hice', texto: 'Observé el lugar y la estructura, armé el guion visual y filmé de frente y por los costados para dimensionar la altura.' },
      { nombre: 'Resultado', texto: 'Logramos varias tomas a pesar del tiempo.' },
    ],
    fotos: ['media/drone-02-cabanas-vistas-desde-el-aire.jpg', 'media/drone-v03-cabana-con-atardecer.jpg', 'media/drone-v33-cabanas-recorrido.jpg'],
    boton: 'Ver las tomas',
    abre: piezas('Cabañas · recorrido', 'Cabaña con atardecer', 'Cabañas vistas desde el aire'),
  },
  {
    id: 'eventos',
    color: { hex: '#2F5F8A' },
    etiqueta: 'Catonas y Villa Elisa · Drone',
    titulo: 'Dos lugares, dos miradas',
    puntos: [
      { nombre: 'Catonas', texto: 'Había muchos árboles: elevé el drone, lo dejé fijo para grabar el desafío de los jóvenes y sumé paneos para dimensionar la actividad.' },
      { nombre: 'Villa Elisa', texto: 'Quise reflejar el día hermoso, el verde y lo enorme del Ecoparque Municipal, con un acercamiento a la casona vieja.' },
    ],
    fotos: ['media/Copia de ultima act drone.mp4', 'media/la plata 1.MP4', 'media/drone-v32-saludo-desde-el-drone.jpg'],
    boton: 'Ver los videos',
    abre: piezas('Catonas · La actividad', 'Catonas · El saludo', 'Ecoparque Villa Elisa'),
  },
]
