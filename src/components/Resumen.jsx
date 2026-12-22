import { formatearPrecio } from '../utils/formato'

// Resumen de la configuración: piezas elegidas, base, IVA, total y botón de reiniciar
function Resumen({ lineas, totales, porcentajeIva, onReiniciar }) {
  const elegidas = lineas.filter((linea) => linea.pieza).length

  return (
    <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-800">🧾 Resumen</h2>
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          {elegidas} de {lineas.length}
        </span>
      </div>

      {/* Barra de progreso de la configuración */}
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all"
          style={{ width: `${(elegidas / lineas.length) * 100}%` }}
        />
      </div>

      <ul className="mt-4 divide-y divide-slate-100">
        {lineas.map(({ categoria, pieza }) => (
          <li key={categoria.id} className="flex items-start justify-between gap-3 py-2 text-sm">
            <div>
              <p className="text-xs text-slate-400">
                <span aria-hidden="true">{categoria.icono}</span> {categoria.nombre}
              </p>
              <p className={pieza ? 'font-medium text-slate-800' : 'italic text-slate-400'}>
                {pieza ? pieza.nombre : 'Sin elegir'}
              </p>
            </div>
            <span className={`shrink-0 font-semibold ${pieza ? 'text-slate-700' : 'text-slate-300'}`}>
              {pieza ? formatearPrecio(pieza.precio) : '—'}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-1 border-t border-slate-200 pt-4 text-sm">
        <div className="flex justify-between text-slate-500">
          <dt>Base imponible</dt>
          <dd>{formatearPrecio(totales.base)}</dd>
        </div>
        <div className="flex justify-between text-slate-500">
          <dt>IVA ({porcentajeIva * 100} %)</dt>
          <dd>{formatearPrecio(totales.iva)}</dd>
        </div>
        <div className="flex items-baseline justify-between pt-2">
          <dt className="text-base font-bold text-slate-800">Total con IVA</dt>
          <dd className="text-2xl font-extrabold text-indigo-600">{formatearPrecio(totales.total)}</dd>
        </div>
      </dl>
      <p className="mt-2 text-xs text-slate-400">Los precios del catálogo no incluyen IVA.</p>

      <button
        type="button"
        onClick={onReiniciar}
        disabled={elegidas === 0}
        className="mt-4 w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700
          hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        ↺ Reiniciar configuración
      </button>
    </div>
  )
}

export default Resumen