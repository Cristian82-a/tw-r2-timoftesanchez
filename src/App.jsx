import { useEffect, useMemo, useState } from 'react'
import categorias from './data/componentes.json'
import Cabecera from './components/Cabecera'
import Categoria from './components/Categoria'
import Resumen from './components/Resumen'
import Avisos from './components/Avisos'
import Configuraciones from './components/Configuraciones'
import FiltroGama from './components/FiltroGama'
import Comparador from './components/Comparador'
import { comprobarCompatibilidad } from './utils/compatibilidad'
import { guardarDato, leerDato } from './utils/almacenamiento'
import { GAMAS, estaEnGama } from './utils/gamas'

const IVA = 0.21
const MAX_GUARDADAS = 3
const CLAVE_ACTUAL = 'configurador-pc-actual'
const CLAVE_GUARDADAS = 'configurador-pc-guardadas'

// Número total de piezas del catálogo
const TOTAL_PIEZAS = categorias.reduce((suma, categoria) => suma + categoria.piezas.length, 0)

function App() {
  // Pieza elegida en cada categoría. Se recupera del localStorage al arrancar.
  const [seleccion, setSeleccion] = useState(() => leerDato(CLAVE_ACTUAL, {}))

  // Configuraciones guardadas con nombre (máximo 3)
  const [guardadas, setGuardadas] = useState(() => {
    const lista = leerDato(CLAVE_GUARDADAS, [])
    return Array.isArray(lista) ? lista : []
  })

  // Gama de precio del filtro (ampliación)
  const [gamaId, setGamaId] = useState('todas')

  // Persistencia con useEffect: se guarda cada vez que cambian
  useEffect(() => {
    guardarDato(CLAVE_ACTUAL, seleccion)
  }, [seleccion])

  useEffect(() => {
    guardarDato(CLAVE_GUARDADAS, guardadas)
  }, [guardadas])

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

  function reiniciar() {
    setSeleccion({})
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

  // Catálogo filtrado por la gama de precio elegida
  const categoriasFiltradas = useMemo(() => {
    const gama = GAMAS.find((g) => g.id === gamaId) ?? GAMAS[0]
    return categorias.map((categoria) => ({
      ...categoria,
      piezas: categoria.piezas.filter((pieza) => estaEnGama(pieza.precio, gama)),
    }))
  }, [gamaId])

  const piezasVisibles = categoriasFiltradas.reduce((suma, categoria) => suma + categoria.piezas.length, 0)

  // ----- Configuraciones guardadas -----
  function guardarConfiguracion(nombre) {
    if (guardadas.length >= MAX_GUARDADAS) return
    const nueva = {
      id: crypto.randomUUID(),
      nombre,
      seleccion,
      total: totales.total,
    }
    setGuardadas((anteriores) => [...anteriores, nueva])
  }

  function cargarConfiguracion(id) {
    const config = guardadas.find((c) => c.id === id)
    if (config) setSeleccion(config.seleccion)
  }

  function eliminarConfiguracion(id) {
    setGuardadas((anteriores) => anteriores.filter((c) => c.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Cabecera />

      {/* grid-cols-1 + min-w-0: en móvil la columna puede encogerse y no se sale de la pantalla */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-3">
        {/* Columna izquierda: filtro y categorías con sus piezas */}
        <div className="min-w-0 space-y-6 lg:col-span-2">
          <FiltroGama
            gamaActiva={gamaId}
            onCambiar={setGamaId}
            piezasVisibles={piezasVisibles}
            piezasTotales={TOTAL_PIEZAS}
          />

          {categoriasFiltradas.map((categoria, indice) => (
            <Categoria
              key={categoria.id}
              categoria={categoria}
              piezaElegida={lineas[indice].pieza}
              onElegir={elegirPieza}
            />
          ))}
        </div>

        {/* Columna derecha: fija (sticky) en escritorio, abajo en móvil */}
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-6 lg:self-start">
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
            <Resumen lineas={lineas} totales={totales} porcentajeIva={IVA} onReiniciar={reiniciar} />
          </div>

          <Configuraciones
            guardadas={guardadas}
            maximo={MAX_GUARDADAS}
            hayPiezas={Object.keys(seleccion).length > 0}
            onGuardar={guardarConfiguracion}
            onCargar={cargarConfiguracion}
            onEliminar={eliminarConfiguracion}
          />
        </aside>
      </main>

      {/* Comparador FUERA del <main>: así el resumen sticky deja de estar fijo
          al terminar el <main> y no se monta encima (ampliación) */}
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <Comparador guardadas={guardadas} categorias={categorias} iva={IVA} />
      </div>
    </div>
  )
}

export default App