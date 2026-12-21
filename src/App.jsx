import categorias from './data/componentes.json'
import Cabecera from './components/Cabecera'
import Categoria from './components/Categoria'

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Cabecera />

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-3">
        {/* Columna izquierda: las categorías con sus piezas */}
        <div className="space-y-6 lg:col-span-2">
          {categorias.map((categoria) => (
            <Categoria key={categoria.id} categoria={categoria} />
          ))}
        </div>

        {/* Columna derecha: aquí irá el resumen */}
        <aside className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
          <h2 className="text-lg font-bold text-slate-800">🧾 Resumen</h2>
          <p className="mt-2 text-sm text-slate-500">Aquí aparecerán las piezas elegidas y el total.</p>
        </aside>
      </main>
    </div>
  )
}

export default App