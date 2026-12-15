/** True si conviene no reproducir video solo: movimiento reducido o ahorro de datos */
export function sinMovimiento() {
  try {
    const red = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    return matchMedia('(prefers-reduced-motion: reduce)').matches || red?.saveData === true
  } catch {
    return false
  }
}
