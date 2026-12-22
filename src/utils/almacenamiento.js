// Lee un valor del localStorage; si no existe o está dañado, devuelve el valor por defecto
export function leerDato(clave, valorPorDefecto) {
  try {
    const guardado = localStorage.getItem(clave)
    return guardado ? JSON.parse(guardado) : valorPorDefecto
  } catch {
    return valorPorDefecto
  }
}

// Guarda un valor en el localStorage convertido a texto JSON
export function guardarDato(clave, valor) {
  localStorage.setItem(clave, JSON.stringify(valor))
}