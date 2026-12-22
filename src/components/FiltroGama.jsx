import { GAMAS } from '../utils/gamas'

// Botones para filtrar las piezas por gama de precio (ampliación)
function FiltroGama({ gamaActiva, onCambiar, piezasVisibles, piezasTotales }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200" aria-labelledby="titulo-filtro">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="titulo-filtro" className="text-sm font-bold uppercase tracking-wide text-slate-500">
          Filtrar por gama de precio
        </h2>
        <span className="text-xs text-slate-500">
          Mostrando <strong className="text-slate-700">{piezasVisibles}</strong> de {piezasTotales} piezas
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Gama de precio">
        {GAMAS.map((gama) => {
          const activa = gama.id === gamaActiva
          return (
            <button
              key={gama.id}
              type="button"
              onClick={() => onCambiar(gama.id)}
              aria-pressed={activa}
              className={`rounded-xl border px-3 py-2 text-left transition ${
                activa
                  ? 'border-indigo-500 bg-indigo-600 text-white shadow'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              <span className="block text-sm font-semibold">{gama.nombre}</span>
              <span className={`block text-xs ${activa ? 'text-indigo-100' : 'text-slate-400'}`}>{gama.etiqueta}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default FiltroGama