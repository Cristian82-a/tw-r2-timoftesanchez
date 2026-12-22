// Estilos según el tipo de aviso (estilos condicionales)
const ESTILOS = {
  error: { caja: 'border-red-300 bg-red-50 text-red-800', icono: '⛔' },
  ok: { caja: 'border-emerald-300 bg-emerald-50 text-emerald-800', icono: '✅' },
  info: { caja: 'border-sky-300 bg-sky-50 text-sky-800', icono: 'ℹ️' },
}

// Lista de avisos de compatibilidad
function Avisos({ avisos }) {
  if (avisos.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
        🔍 Elige procesador, placa base y fuente para comprobar la compatibilidad.
      </p>
    )
  }

  return (
    <ul className="space-y-2" aria-live="polite">
      {avisos.map((aviso) => {
        const estilo = ESTILOS[aviso.tipo]
        return (
          <li
            key={aviso.titulo}
            role={aviso.tipo === 'error' ? 'alert' : undefined}
            className={`flex gap-3 rounded-xl border p-3 text-sm ${estilo.caja}`}
          >
            <span aria-hidden="true">{estilo.icono}</span>
            <div>
              <p className="font-semibold">{aviso.titulo}</p>
              <p>{aviso.texto}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default Avisos