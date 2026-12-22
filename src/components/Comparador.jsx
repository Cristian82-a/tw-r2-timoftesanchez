import { useState } from 'react'
import { formatearPrecio } from '../utils/formato'

// Compara dos configuraciones guardadas pieza a pieza (ampliación)
function Comparador({ guardadas, categorias, iva }) {
  const [idA, setIdA] = useState('')
  const [idB, setIdB] = useState('')

  if (guardadas.length < 2) {
    return (
      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-lg font-bold text-slate-800">⚖️ Comparar configuraciones</h2>
        <p className="mt-2 text-sm text-slate-500">
          Guarda al menos dos configuraciones para poder compararlas.
        </p>
      </section>
    )
  }

  // Si la elegida ya no existe (por ejemplo, se eliminó), se usa la primera o la segunda
  const configA = guardadas.find((c) => c.id === idA) ?? guardadas[0]
  const configB = guardadas.find((c) => c.id === idB) ?? guardadas[1]

  // Pieza elegida en una categoría para una configuración
  function pieza(config, categoria) {
    return categoria.piezas.find((p) => p.id === config.seleccion[categoria.id]) ?? null
  }

  // Total con IVA calculado a partir de las piezas
  function total(config) {
    const base = categorias.reduce((suma, categoria) => suma + (pieza(config, categoria)?.precio ?? 0), 0)
    return base * (1 + iva)
  }

  const totalA = total(configA)
  const totalB = total(configB)
  const diferencia = Math.abs(totalA - totalB)

  const selector = (etiqueta, valor, onCambiar) => (
    <label className="block text-sm font-medium text-slate-700">
      {etiqueta}
      <select
        value={valor.id}
        onChange={(e) => onCambiar(e.target.value)}
        className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        {guardadas.map((c) => (
          <option key={c.id} value={c.id}>{c.nombre}</option>
        ))}
      </select>
    </label>
  )

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200" aria-labelledby="titulo-comparar">
      <h2 id="titulo-comparar" className="text-lg font-bold text-slate-800">⚖️ Comparar configuraciones</h2>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {selector('Configuración A', configA, setIdA)}
        {selector('Configuración B', configB, setIdB)}
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <th scope="col" className="py-2 pr-3">Categoría</th>
              <th scope="col" className="py-2 pr-3">{configA.nombre}</th>
              <th scope="col" className="py-2">{configB.nombre}</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((categoria) => {
              const piezaA = pieza(configA, categoria)
              const piezaB = pieza(configB, categoria)
              const distinta = piezaA?.id !== piezaB?.id
              return (
                <tr key={categoria.id} className={`border-b border-slate-100 ${distinta ? 'bg-amber-50' : ''}`}>
                  <th scope="row" className="py-2 pr-3 font-medium text-slate-600">
                    <span aria-hidden="true">{categoria.icono}</span> {categoria.nombre}
                  </th>
                  {[piezaA, piezaB].map((p, i) => (
                    <td key={i} className="py-2 pr-3">
                      {p ? (
                        <>
                          <span className="block text-slate-800">{p.nombre}</span>
                          <span className="text-xs text-slate-500">{formatearPrecio(p.precio)}</span>
                        </>
                      ) : (
                        <span className="italic text-slate-400">Sin elegir</span>
                      )}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" className="pt-3 pr-3 text-slate-800">Total con IVA</th>
              {[totalA, totalB].map((t, i) => {
                const masBarata = t < (i === 0 ? totalB : totalA)
                return (
                  <td key={i} className="pt-3 pr-3">
                    <span className={`text-lg font-extrabold ${masBarata ? 'text-emerald-600' : 'text-slate-800'}`}>
                      {formatearPrecio(t)}
                    </span>
                    {masBarata && (
                      <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                        Más barata
                      </span>
                    )}
                  </td>
                )
              })}
            </tr>
          </tfoot>
        </table>
      </div>

      <p className="mt-3 text-sm text-slate-600">
        {diferencia === 0
          ? 'Las dos configuraciones cuestan lo mismo.'
          : <>Diferencia de precio: <strong>{formatearPrecio(diferencia)}</strong>. Las filas en ámbar son las piezas que cambian.</>}
      </p>
    </section>
  )
}

export default Comparador