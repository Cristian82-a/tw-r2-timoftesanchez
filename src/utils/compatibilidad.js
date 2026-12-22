// Margen de seguridad para la fuente: se recomienda un 20 % más del consumo estimado
const MARGEN_FUENTE = 1.2

// Recibe las líneas del resumen ({ categoria, pieza }) y devuelve los avisos de compatibilidad
export function comprobarCompatibilidad(lineas) {
  const pieza = (id) => lineas.find((linea) => linea.categoria.id === id)?.pieza ?? null

  const procesador = pieza('procesador')
  const placa = pieza('placa')
  const fuente = pieza('fuente')

  const avisos = []

  // 1. Socket del procesador y de la placa base
  if (procesador && placa) {
    if (procesador.socket === placa.socket) {
      avisos.push({
        tipo: 'ok',
        titulo: 'Socket compatible',
        texto: `El procesador y la placa base usan el socket ${procesador.socket}.`,
      })
    } else {
      avisos.push({
        tipo: 'error',
        titulo: 'Socket incompatible',
        texto: `El procesador usa el socket ${procesador.socket} y la placa base el ${placa.socket}. Elige piezas con el mismo socket.`,
      })
    }
  }

  // 2. Potencia de la fuente
  const consumo = lineas.reduce((suma, linea) => suma + (linea.pieza?.consumo ?? 0), 0)
  const recomendada = Math.ceil(consumo * MARGEN_FUENTE)

  if (consumo > 0 && !fuente) {
    avisos.push({
      tipo: 'info',
      titulo: 'Consumo estimado',
      texto: `El equipo consume unos ${consumo} W. Elige una fuente de al menos ${recomendada} W.`,
    })
  }

  if (fuente && consumo > 0) {
    if (fuente.potencia >= recomendada) {
      avisos.push({
        tipo: 'ok',
        titulo: 'Fuente suficiente',
        texto: `La fuente de ${fuente.potencia} W cubre el consumo estimado de ${consumo} W (se recomiendan ${recomendada} W).`,
      })
    } else {
      avisos.push({
        tipo: 'error',
        titulo: 'Fuente insuficiente',
        texto: `La fuente de ${fuente.potencia} W se queda corta: el equipo consume unos ${consumo} W y se recomiendan al menos ${recomendada} W.`,
      })
    }
  }

  return { avisos, consumo, recomendada }
}