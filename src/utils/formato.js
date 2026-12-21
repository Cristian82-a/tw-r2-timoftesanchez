// Convierte un número en precio con formato español: 199 → "199,00 €"
// (en español, las cifras de 4 dígitos no llevan punto de miles: 1029 → "1029,00 €")
export function formatearPrecio(valor) {
  return valor.toLocaleString('es-ES', {
    style: 'currency',
    currency: 'EUR',
  })
}