import { formatearPrecio } from '../utils/formato'

// Tarjeta reutilizable: muestra una pieza con su nombre, precio y características
function TarjetaPieza({ pieza }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-slate-800">{pieza.nombre}</h3>

      <ul className="mt-2 flex-1 space-y-1 text-sm text-slate-500">
        {pieza.caracteristicas.map((caracteristica) => (
          <li key={caracteristica} className="flex gap-2">
            <span className="text-indigo-400" aria-hidden="true">•</span>
            {caracteristica}
          </li>
        ))}
      </ul>

      <p className="mt-3 text-lg font-bold text-indigo-600">{formatearPrecio(pieza.precio)}</p>
    </article>
  )
}

export default TarjetaPieza