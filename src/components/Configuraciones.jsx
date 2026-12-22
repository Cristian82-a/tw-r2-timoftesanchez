import { useState } from 'react'
import { formatearPrecio } from '../utils/formato'

// Guardar la configuración actual con un nombre y cargar o eliminar las guardadas
function Configuraciones({ guardadas, maximo, hayPiezas, onGuardar, onCargar, onEliminar }) {
  const [nombre, setNombre] = useState('')
  const [error, setError] = useState('')

  const lleno = guardadas.length >= maximo

  function enviar(evento) {
    evento.preventDefault()
    const limpio = nombre.trim()

    if (!limpio) return setError('Escribe un nombre para la configuración.')
    if (!hayPiezas) return setError('Elige al menos una pieza antes de guardar.')
    if (guardadas.some((c) => c.nombre.toLowerCase() === limpio.toLowerCase())) {
      return setError('Ya tienes una configuración con ese nombre.')
    }

    onGuardar(limpio)
    setNombre('')
    setError('')
  }

  return (
    <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-slate-800">💾 Mis configuraciones</h2>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            lleno ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {guardadas.length} / {maximo}
        </span>
      </div>

      {/* Formulario para guardar la configuración actual */}
      <form onSubmit={enviar} className="mt-3" noValidate>
        <label htmlFor="nombre-config" className="text-sm font-medium text-slate-700">
          Nombre de la configuración
        </label>
        <div className="mt-1 flex gap-2">
          <input
            id="nombre-config"
            type="text"
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value)
              setError('')
            }}
            disabled={lleno}
            maxLength={30}
            placeholder={lleno ? 'Máximo alcanzado' : 'Ej.: PC gaming'}
            className={`min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-400
              disabled:cursor-not-allowed disabled:bg-slate-100 ${error ? 'border-red-400' : 'border-slate-300'}`}
          />
          <button
            type="submit"
            disabled={lleno}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700
              disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Guardar
          </button>
        </div>
        {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        {lleno && (
          <p className="mt-1 text-xs text-amber-700">
            Has llegado al máximo de {maximo}. Elimina una para guardar otra.
          </p>
        )}
      </form>

      {/* Lista de configuraciones guardadas */}
      {guardadas.length === 0 ? (
        <p className="mt-4 text-sm italic text-slate-400">Todavía no has guardado ninguna configuración.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {guardadas.map((config) => (
            <li
              key={config.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3"
            >
              <div>
                <p className="font-semibold text-slate-800">{config.nombre}</p>
                <p className="text-xs text-slate-500">
                  {Object.keys(config.seleccion).length} piezas · {formatearPrecio(config.total)}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onCargar(config.id)}
                  className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600"
                >
                  Cargar
                </button>
                <button
                  type="button"
                  onClick={() => onEliminar(config.id)}
                  aria-label={`Eliminar la configuración ${config.nombre}`}
                  className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Configuraciones