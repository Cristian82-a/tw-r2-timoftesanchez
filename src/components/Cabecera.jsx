// Cabecera de la aplicación
function Cabecera() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6">
        <span className="text-3xl" aria-hidden="true">🖥️</span>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">Configurador de PC</h1>
          <p className="text-sm text-slate-300">Monta tu ordenador pieza a pieza y calcula el presupuesto</p>
        </div>
      </div>
    </header>
  )
}

export default Cabecera