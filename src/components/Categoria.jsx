import TarjetaPieza from './TarjetaPieza'

// Muestra una categoría con sus piezas y marca cuál está elegida
function Categoria({ categoria, piezaElegida, onElegir }) {
  return (
    <section className="rounded-2xl bg-white/60 p-4 ring-1 ring-slate-200 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800">
          <span aria-hidden="true">{categoria.icono}</span>
          {categoria.nombre}
        </h2>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            piezaElegida ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
          }`}
        >
          {piezaElegida ? `✓ ${piezaElegida.nombre}` : 'Sin elegir'}
        </span>
      </div>

      {categoria.piezas.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 p-4 text-center text-sm text-slate-500">
          No hay piezas de esta categoría en la gama de precio seleccionada.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {categoria.piezas.map((pieza) => (
            <TarjetaPieza
              key={pieza.id}
              pieza={pieza}
              seleccionada={pieza.id === piezaElegida?.id}
              onElegir={() => onElegir(categoria.id, pieza.id)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Categoria