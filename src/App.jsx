import { useMemo, useState } from 'react'
import categorias from './data/componentes.json'
import Cabecera from './components/Cabecera'
import Categoria from './components/Categoria'
import Resumen from './components/Resumen'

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
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <Resumen lineas={lineas} totales={totales} porcentajeIva={IVA} />
        </aside>
      </main>
    </div>
  )
}

export default App