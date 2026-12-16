export const firebase = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
}

export const configurado = Object.values(firebase).every(Boolean)

/** Clave para leer los videos originales con la API de Drive */
export const claveDrive = (import.meta.env.VITE_DRIVE_API_KEY as string | undefined) || firebase.apiKey
