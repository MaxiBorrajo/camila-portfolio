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
| Video de portada, proyectos, casos y Archivo | El admin (`/#admin`) |
| Contenido inicial (antes del primer guardado) | `src/data/trabajos.ts`, `proyectos.ts`, `casos.ts` |
| Enlaces a los archivos de Drive | `src/data/drive.ts` |
| Colores y diseño | `src/styles.css` |
| Archivos de imagen y video | `public/media/` |

## Admin

Se entra agregando `#admin` a la dirección del sitio. Guarda en Firebase (Firestore), y los visitantes ven el cambio al recargar.

Configuración, una sola vez, en [la consola de Firebase](https://console.firebase.google.com):

1. Crear un proyecto y agregarle una app web; de ahí salen los cuatro valores de `.env.example`.
2. **Authentication** → Método de acceso → activar *Correo electrónico/contraseña* → Usuarios → agregar el usuario.
3. **Firestore Database** → crear la base → Reglas → pegar `firestore.rules` y publicar.
4. En Firestore, crear la colección `admins` con un documento cuyo id sea el UID del usuario (está en Authentication; puede tener cualquier campo). Sin esto no se puede guardar.
5. Copiar `.env.example` a `.env.local` y completarlo. Cargar las mismas variables en Vercel (Settings → Environment Variables) y volver a publicar.
6. Entrar en `/#admin` y tocar **Guardar** para subir el contenido actual.

### Videos en calidad original

El admin pide un enlace de Drive (compartido con "cualquiera con el enlace"). Para reproducir el archivo original hace falta, una vez:

1. En [Google Cloud](https://console.cloud.google.com/apis/library/drive.googleapis.com), con el mismo proyecto de Firebase, habilitar **Google Drive API**.
2. En *Credenciales*, abrir la clave de la app web: si tiene restricciones de API, agregar Drive API (o crear otra clave y ponerla en `VITE_DRIVE_API_KEY`). Conviene restringirla a la dirección del sitio y a `localhost`.

Sin esto, los videos se ven en el reproductor de Drive, que los recomprime. Subir archivos MP4 (H.264); otros formatos pueden no verse en algunos navegadores.

Desde el primer guardado, el sitio usa lo de Firebase: editar `trabajos.ts` o `proyectos.ts` ya no lo cambia.

## Diseños

Hay cuatro: Diario, Jardín, Visor y Cuaderno (el hero del Visor sobre el papel del Diario, con muestras de color, "Encuadrar" y "De cerca y desde arriba"). Se eligen con la barra de abajo o con `?diseno=jardin` en la dirección.
Ya está elegido Cuaderno: en `src/data/sitio.ts` `mostrarSelector` está en `false` y `disenoInicial` en `'cuaderno'`. Para volver a comparar diseños, poner `mostrarSelector: true`.

## Drive

Las imágenes se piden a Drive y, si falla, usan la copia de `public/media`. Los archivos tienen que seguir compartidos por enlace.
