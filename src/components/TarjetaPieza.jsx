import { formatearPrecio } from '../utils/formato'

// Tarjeta reutilizable: muestra una pieza y permite elegirla con un clic
function TarjetaPieza({ pieza, seleccionada, onElegir }) {
  return (
    <button
      type="button"
      onClick={onElegir}
      aria-pressed={seleccionada}
      className={`flex h-full w-full flex-col rounded-xl border p-4 text-left shadow-sm transition
        hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400
        ${seleccionada
          ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-500'
          : 'border-slate-200 bg-white'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-slate-800">{pieza.nombre}</h3>
        {seleccionada && (
          <span className="shrink-0 rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
            ✓ Elegida
          </span>
        )}
      </div>

      <ul className="mt-2 flex-1 space-y-1 text-sm text-slate-500">
        {pieza.caracteristicas.map((caracteristica) => (
          <li key={caracteristica} className="flex gap-2">
            <span className="text-indigo-400" aria-hidden="true">•</span>
            {caracteristica}
          </li>
        ))}
      </ul>

      <p className="mt-3 text-lg font-bold text-indigo-600">{formatearPrecio(pieza.precio)}</p>
    </button>
  )
}

export default TarjetaPieza