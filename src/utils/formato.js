// Convierte un número en precio con formato español: 1029 → "1.029,00 €"
export function formatearPrecio(valor) {
  return valor.toLocaleString('es-ES', {
    style: 'currency',
    currency: 'EUR',
  })
}