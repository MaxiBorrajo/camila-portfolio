# Portfolio de Camila Borrajo

React + TypeScript + Vite.

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/, listo para subir a cualquier hosting estático
```

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Textos, WhatsApp, Instagram, filtros, mensajes, rasgos y "Ahora estoy aprendiendo" (Cuaderno) | `src/data/sitio.ts` |
| Fotos, videos y notas (y su orden) | `src/data/trabajos.ts` |
| Los 4 proyectos destacados | `src/data/proyectos.ts` |
| Detalle y cifras de los casos de redes | `src/data/casos.ts` |
| Enlaces a los archivos de Drive | `src/data/drive.ts` |
| Colores y diseño | `src/styles.css` |
| Archivos de imagen y video | `public/media/` |

## Diseños

Hay cuatro: Diario, Jardín, Visor y Cuaderno (el hero del Visor sobre el papel del Diario, con muestras de color, "Encuadrar" y "De cerca y desde arriba"). Se eligen con la barra de abajo o con `?diseno=jardin` en la dirección.
Ya está elegido Cuaderno: en `src/data/sitio.ts` `mostrarSelector` está en `false` y `disenoInicial` en `'cuaderno'`. Para volver a comparar diseños, poner `mostrarSelector: true`.

## Drive

Las imágenes se piden a Drive y, si falla, usan la copia de `public/media`. Los archivos tienen que seguir compartidos por enlace.
