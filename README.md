# 🖥️ Configurador de presupuesto de un PC (TW-R2)

Aplicación web desarrollada con **React** y **Tailwind CSS** para montar un ordenador eligiendo sus componentes. Calcula el precio total con IVA, avisa de problemas de compatibilidad (socket y potencia de la fuente) y permite guardar, cargar y comparar configuraciones.

**Autor:** Cristian Timofte Sánchez — DAW, IES L'Estació

**Módulo:** Diseño de Interfaces Web (DIW) — Tarea 2, nivel medio

---

## ✨ Funcionalidades

### Obligatorias
- **7 categorías** cargadas desde `src/data/componentes.json`: procesador, placa base, RAM, almacenamiento, tarjeta gráfica, fuente y caja.
- **Selección de una pieza por categoría** con nombre, precio y características. Al elegir otra pieza se sustituye la anterior; al pulsar de nuevo la elegida, se quita.
- **Resumen lateral** con las piezas elegidas, barra de progreso, base imponible, IVA (21 %) y **total con IVA**. Es **fijo (`sticky`) en escritorio** y queda **abajo en móvil**.
- **Avisos de compatibilidad** con estilos condicionales:
  - **Socket**: el procesador y la placa base deben usar el mismo (AM5 o LGA1700).
  - **Potencia**: se suma el consumo de las piezas, se añade un 20 % de margen y se comprueba que la fuente llegue.
  - Si hay algún error, el resumen se rodea de un borde rojo.
- **Botón para reiniciar** la configuración.
- **Guardar hasta 3 configuraciones con nombre**, cargarlas y eliminarlas. Se conservan al recargar la página (`localStorage`).

### Ampliaciones
- **Filtro por gama de precio** (todas, económica, media y alta). Las categorías sin piezas en esa gama muestran un aviso, y las piezas ya elegidas se mantienen en el resumen.
- **Comparar dos configuraciones guardadas** en una tabla: las filas con piezas distintas se resaltan, la más barata aparece en verde y se muestra la diferencia de precio.

---

## 🛠️ Tecnologías
- [React](https://react.dev/) con Vite
- [Tailwind CSS v4](https://tailwindcss.com/) con el plugin `@tailwindcss/vite`
- JavaScript (ES modules)

---

## 🚀 Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/Cristian82-a/tw-r2-timoftesanchez.git

# 2. Entrar en la carpeta
cd tw-r2-timoftesanchez

# 3. Instalar las dependencias
npm install

# 4. Arrancar el servidor de desarrollo
npm run dev
```

Después se abre en el navegador `http://localhost:5173`.

> La carpeta `node_modules` no se incluye en el repositorio (está en `.gitignore`). Se genera con `npm install`.

### Integración de Tailwind
Tal como indica el enunciado:
- En `vite.config.js` se añade el plugin `tailwindcss()`.
- En `src/index.css` se importa con `@import "tailwindcss";`.

---

## 🧩 Estructura del proyecto

```
src/
├── data/
│   └── componentes.json       → Categorías y piezas (precio, socket, consumo, potencia...)
├── components/
│   ├── Cabecera.jsx           → Cabecera de la aplicación
│   ├── FiltroGama.jsx         → Botones del filtro por gama de precio (ampliación)
│   ├── Categoria.jsx          → Una categoría con sus piezas
│   ├── TarjetaPieza.jsx       → Tarjeta reutilizable de una pieza (se puede elegir)
│   ├── Avisos.jsx             → Avisos de compatibilidad con estilos condicionales
│   ├── Resumen.jsx            → Piezas elegidas, total con IVA y botón de reiniciar
│   ├── Configuraciones.jsx    → Guardar, cargar y eliminar configuraciones
│   └── Comparador.jsx         → Tabla para comparar dos configuraciones (ampliación)
├── utils/
│   ├── formato.js             → formatearPrecio()
│   ├── compatibilidad.js      → comprobarCompatibilidad(): socket y potencia
│   ├── almacenamiento.js      → leerDato() y guardarDato() para el localStorage
│   └── gamas.js               → Gamas de precio y estaEnGama()
├── App.jsx                    → Estado, cálculos y estructura de la página
├── main.jsx
└── index.css                  → @import "tailwindcss";
```

```
App
├── Cabecera
├── FiltroGama          (gamaActiva, onCambiar)
├── Categoria × 7       (categoria, piezaElegida, onElegir)
│   └── TarjetaPieza    (pieza, seleccionada, onElegir)
├── Avisos              (avisos)
├── Resumen             (lineas, totales, onReiniciar)
├── Configuraciones     (guardadas, onGuardar, onCargar, onEliminar)
└── Comparador          (guardadas, categorias)
```

### Estado y hooks (App.jsx)
| Hook | Uso |
|---|---|
| `useState` | `seleccion` (pieza elegida por categoría), `guardadas` (máx. 3) y `gamaId` (filtro). Los componentes `Configuraciones` y `Comparador` tienen además su propio estado local. |
| `useMemo` | `lineas` (pieza de cada categoría), `totales` (base, IVA y total), avisos de compatibilidad y `categoriasFiltradas`. Solo se recalculan cuando cambian sus dependencias. |
| `useEffect` | Guarda `seleccion` y `guardadas` en `localStorage` cada vez que cambian. Al arrancar se leen con `useState(() => leerDato(...))`. |

Todo el estado compartido vive en `App` (*lifting state up*): los hijos reciben los datos por **props** y avisan de los cambios mediante funciones (`onElegir`, `onGuardar`, `onCargar`...).

---

## 🎨 Diseño con Tailwind
- **Grid responsive**: `grid-cols-1` en móvil y `lg:grid-cols-3` en escritorio (catálogo en 2 columnas y resumen en 1). Las piezas usan `sm:grid-cols-2`.
- **Resumen sticky**: `lg:sticky lg:top-6 lg:self-start`.
- **Estilos condicionales**: tarjeta elegida (`ring-2 ring-indigo-500`), avisos rojo/verde/azul, borde rojo con errores, botón activo del filtro y filas resaltadas del comparador.
- **Accesibilidad**: tarjetas como `<button>` con `aria-pressed`, `role="alert"` en los errores, `aria-live` en los avisos y `label` en los campos.

### Problemas encontrados y soluciones
- En móvil el contenido se salía de la pantalla: la columna del grid no se encogía por debajo de su contenido. Se solucionó con `grid-cols-1` y `min-w-0`.
- El resumen sticky se montaba encima del comparador: se sacó el comparador fuera del `<main>`, para que el sticky termine al acabar el `<main>`.
- La tabla del comparador no cabe en móvil: se envuelve en `overflow-x-auto` para poder deslizarla de lado sin romper la página.

---

## 🤖 Uso de IA y origen del código
Este proyecto se ha desarrollado con la ayuda de **Claude (Anthropic)** como asistente:
- La IA propuso la estructura de componentes y el código de cada fase, que he revisado, probado en el navegador (escritorio, tablet y móvil) y subido paso a paso con un commit por funcionalidad.
- Los nombres de las piezas son de productos reales, pero los **precios y consumos son aproximados** e inventados para el ejercicio.
- El margen del 20 % para la fuente es una recomendación habitual al dimensionar fuentes de alimentación.
- No se ha copiado código de otros repositorios. Las clases siguen la documentación oficial de Tailwind CSS y React.