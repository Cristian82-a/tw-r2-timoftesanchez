import { useMemo, useState } from 'react'
import categorias from './data/componentes.json'
import Cabecera from './components/Cabecera'
import Categoria from './components/Categoria'
import Resumen from './components/Resumen'
import Avisos from './components/Avisos'
import { comprobarCompatibilidad } from './utils/compatibilidad'

const IVA = 0.21

function App() {
  // Pieza elegida en cada categoría: { procesador: 'cpu-r5-7600', placa: 'mb-b650', ... }
  const [seleccion, setSeleccion] = useState({})

  // Elige una pieza; si ya estaba elegida, la quita
  function elegirPieza(categoriaId, piezaId) {
    setSeleccion((anterior) => {
      if (anterior[categoriaId] === piezaId) {
        const { [categoriaId]: _quitada, ...resto } = anterior
        return resto
      }
      return { ...anterior, [categoriaId]: piezaId }
    })
  }

  // Una línea por categoría con su pieza elegida (o null).
  // useMemo: solo se recalcula cuando cambia la selección.
  const lineas = useMemo(
    () =>
      categorias.map((categoria) => ({
        categoria,
        pieza: categoria.piezas.find((pieza) => pieza.id === seleccion[categoria.id]) ?? null,
      })),
    [seleccion]
  )

  // Base imponible, IVA y total con IVA
  const totales = useMemo(() => {
    const base = lineas.reduce((suma, { pieza }) => suma + (pieza ? pieza.precio : 0), 0)
    const iva = base * IVA
    return { base, iva, total: base + iva }
  }, [lineas])

  // Avisos de compatibilidad (socket y potencia de la fuente)
  const { avisos, consumo } = useMemo(() => comprobarCompatibilidad(lineas), [lineas])
  const hayErrores = avisos.some((aviso) => aviso.tipo === 'error')

  return (
    <div className="min-h-screen bg-slate-100">
      <Cabecera />

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-3">
        {/* Columna izquierda: las categorías con sus piezas */}
        <div className="space-y-6 lg:col-span-2">
          {categorias.map((categoria) => (
            <Categoria
              key={categoria.id}
              categoria={categoria}
              piezaElegidaId={seleccion[categoria.id]}
              onElegir={elegirPieza}
            />
          ))}
        </div>

        {/* Columna derecha: resumen fijo (sticky) en escritorio, abajo en móvil */}
        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <section aria-labelledby="titulo-compatibilidad">
            <h2 id="titulo-compatibilidad" className="mb-2 flex items-center justify-between text-sm font-bold uppercase tracking-wide text-slate-500">
              Compatibilidad
              {consumo > 0 && (
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold normal-case tracking-normal text-slate-600">
                  ⚡ {consumo} W
                </span>
              )}
            </h2>
            <Avisos avisos={avisos} />
          </section>

          <div className={hayErrores ? 'rounded-2xl ring-2 ring-red-400' : ''}>
            <Resumen lineas={lineas} totales={totales} porcentajeIva={IVA} />
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App