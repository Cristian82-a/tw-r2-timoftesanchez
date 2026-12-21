import TarjetaPieza from './TarjetaPieza'

// Muestra una categoría (por ejemplo, "Procesador") con todas sus piezas
function Categoria({ categoria }) {
  return (
    <section className="rounded-2xl bg-white/60 p-4 ring-1 ring-slate-200 sm:p-5">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-800">
        <span aria-hidden="true">{categoria.icono}</span>
        {categoria.nombre}
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        {categoria.piezas.map((pieza) => (
          <TarjetaPieza key={pieza.id} pieza={pieza} />
        ))}
      </div>
    </section>
  )
}

export default Categoria