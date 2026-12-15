import type { Caso } from './tipos'

export const casos: Caso[] = [
  {
    id: 'lader',
    titulo: 'Caso Lader Care',
    cifra: '0 → 2.817',
    cifraTexto: 'seguidores en tres meses',
    cuenta: '@ladercare',
    color: 'sol',
    categorias: ['redes', 'resultados'],
    piezas: [
      { src: 'media/redes-25-posts-para-lader-care.jpg', alt: 'Más que una agencia, un socio estratégico' },
      { src: 'media/redes-26-posts-para-lader-care.jpg', alt: 'Equipo que trabaja de forma integral' },
      { src: 'media/redes-27-posts-para-lader-care.jpg', alt: 'Vos cuidás a tus pacientes' },
    ],
    detalle: {
      rubro: 'Caso real · Redes sociales',
      titulo: 'Lader Care: de cero a 2.817 seguidores en tres meses',
      bajada: '@ladercare · cuenta nueva, trabajada desde cero',
      antes: { etiqueta: 'Antes · cuenta nueva', valor: '0', texto: 'seguidores' },
      despues: { etiqueta: 'Hoy · 16 nov 2026', valor: '2.817', texto: 'seguidores · 23 publicaciones' },
      fuente: 'Fuente: perfil público de Instagram, 16/11/2026.',
    },
  },
  {
    id: 'naomi',
    titulo: 'Caso Naomi',
    cifra: '+174%',
    cifraTexto: 'alcance en no seguidores',
    cuenta: '@mkp.naomi',
    color: 'crema',
    categorias: ['redes', 'resultados'],
    piezas: [
      { src: 'media/redes-21-carrusel-de-instagram.jpg', alt: 'Cositas que me preguntan después de un facial' },
      { src: 'media/redes-22-carrusel-de-instagram.jpg', alt: '¿Me puedo bañar?' },
      { src: 'media/redes-23-carrusel-de-instagram.jpg', alt: '¿Me puedo maquillar?' },
      { src: 'media/redes-24-carrusel-de-instagram.jpg', alt: 'Cumplir con las recomendaciones' },
    ],
    detalle: {
      rubro: 'Caso real · Redes sociales',
      titulo: 'Naomi, cosmetóloga: más alcance en tres meses',
      bajada: '@mkp.naomi · Avellaneda',
      antes: { etiqueta: 'Antes · 13 ago 2026', valor: '1.720', texto: 'seguidores · 157 publicaciones' },
      despues: { etiqueta: 'Después · 16 nov 2026', valor: '1.789', texto: 'seguidores · +69 en tres meses' },
      metricas: [
        { valor: '6.151', variacion: '+174,0%', texto: 'visualizaciones de no seguidores · 30 días' },
        { valor: '13.139', variacion: '+8,0%', texto: 'visualizaciones totales · 30 días' },
        { valor: '7,2 mil', variacion: 'Reels', texto: 'visualizaciones en reels' },
      ],
      fuente: 'Fuente: panel profesional de Instagram. Visualizaciones de los últimos 30 días vs. período anterior.',
    },
  },
]
