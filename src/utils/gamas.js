// Gamas de precio para el filtro (min incluido, max excluido)
export const GAMAS = [
  { id: 'todas', nombre: 'Todas', etiqueta: 'Cualquier precio', min: 0, max: Infinity },
  { id: 'economica', nombre: 'Económica', etiqueta: 'Menos de 100 €', min: 0, max: 100 },
  { id: 'media', nombre: 'Media', etiqueta: 'De 100 a 299 €', min: 100, max: 300 },
  { id: 'alta', nombre: 'Alta', etiqueta: '300 € o más', min: 300, max: Infinity },
]

// Devuelve true si el precio está dentro de la gama
export function estaEnGama(precio, gama) {
  return precio >= gama.min && precio < gama.max
}