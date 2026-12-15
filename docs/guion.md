# Guion del desarrollo — Relatos de Papel

Diario de desarrollo de la Actividad 1 de *Desarrollo Web: Full Stack* (UNIR, MISSI).
Recoge **qué se hizo en cada paso, los errores que aparecieron y cómo se resolvieron,
de dónde salen los datos y las imágenes, y qué componentes y hooks se usan**.
Sirve de base para el vídeo-memoria y se actualiza al cerrar cada paso.

- **Autor:** Alexis Gabriel Luna Montalvo (Equipo 98, trabajo individual)
- **Repositorio:** https://github.com/Lex-Luna/relatos-papel-react
- **Entrega:** 18-dic-2026
- **Registro detallado de IA:** [`registro-ia.md`](registro-ia.md)

---

## 1. Pasos realizados

### Paso 1 — Esqueleto del proyecto (30-nov-2026)

**Objetivo:** tener un proyecto React que arranque, con las herramientas que vamos a usar.

- Proyecto creado con **Vite** (plantilla React) e instalados **React Router** y **Sass**.
- Linter **Oxlint** (viene con la plantilla de Vite).
- Estructura de carpetas pensada desde el principio: `components/`, `pages/`, `context/`,
  `hooks/`, `data/`, `router/`, `styles/`. Las vacías llevaban un `.gitkeep` para que git las guardara.
- `styles/globals.scss` con un reset mínimo (`box-sizing`, márgenes).

**Commit:** `2b2ec9c`

### Paso 2 — Router con las 7 vistas y Layout (01-dic-2026)

**Objetivo:** que cada URL pinte su vista, aunque todavía estén vacías.

- `router/AppRouter.jsx` con `BrowserRouter`, `Routes` y `Route`: **7 rutas**
  (`/`, `/login`, `/home`, `/book/:id`, `/checkout`, `/profile` y `*` para el 404).
  El enunciado pide un mínimo de 4.
- **Rutas anidadas:** las vistas internas cuelgan de `Layout`, que pinta el `Header` y un
  `<Outlet />` (el hueco donde React Router coloca la vista hija). Landing y Login quedan fuera
  del Layout para que no lleven cabecera.
- Una carpeta por vista en `pages/`, cada una con un marcador de texto.

**Commit:** `e5f1ba5`

### Paso 3 — Datos de prueba con IA y catálogo con buscador (15-dic-2026)

**Objetivo:** vista principal con la lista de libros y un buscador por título.

- `data/books.js`: catálogo de **12 libros generado con IA** (ver sección 3, Fuentes).
- Componentes nuevos: `BookCover`, `BookCard`, `BookList` y `SearchBar`.
- `Home`:
  - `useEffect` con `[]` simula la descarga de datos desde un servidor (400 ms) y muestra
    "Cargando libros…" mientras tanto; su `return` cancela el temporizador si se sale de la vista.
  - `useState` para el catálogo, el estado de carga y el texto buscado.
  - La lista filtrada **no se guarda en el estado**: se calcula en cada render a partir del
    catálogo y del texto. Menos estado = menos posibilidades de que se desincronice.
- `SearchBar` es un **componente controlado**: el texto vive en `Home` y el input solo lo muestra
  y avisa de los cambios.
- `BookCard` es un enlace a `/book/:id` y **no** tiene botón de añadir al carrito (requisito).

**Comprobación:** al escribir "del" quedan *La sombra del viento* y *El nombre del viento*.
**Commit:** `348c722` (+ `0677337`, README)

### Paso 4 — Detalle del libro, contexto del carrito y custom hook (15-dic-2026)

**Objetivo:** poder abrir un libro y añadirlo a un carrito compartido por toda la app.

- `context/CartContext.js`: crea el contexto con `createContext(null)`.
- `context/CartProvider.jsx`: guarda el carrito con `useState` y ofrece `addToCart`,
  `removeFromCart`, `clearCart`, `totalItems` y `totalPrice`.
  - Las funciones crean **arrays nuevos** en vez de modificar el existente (inmutabilidad),
    usando la forma `setItems(prev => ...)` porque el estado nuevo depende del anterior.
  - Un `useEffect` con `[items]` guarda el carrito en `localStorage`: no se pierde al recargar.
  - `useState(loadCart)` (inicialización perezosa): `localStorage` se lee solo la primera vez.
- `hooks/useCart.js`: **custom hook** que envuelve `useContext(CartContext)` y lanza un error
  claro si se usa fuera del `CartProvider`.
- `App.jsx`: el `CartProvider` envuelve al router, así todas las vistas tienen acceso al carrito.
- `BookPage`: lee el `:id` con `useParams`, busca el libro, muestra su ficha y el botón
  **"Añadir al carrito" (el único sitio de la app donde se puede añadir)**. Si el libro no
  existe (`/book/999`) muestra "Libro no encontrado". Botón "Volver" con `navigate(-1)`.
- `Header`: contador 🛒 con `totalItems`. Prueba de que el estado es compartido: el Header y
  la ficha son componentes distintos y los dos ven el mismo carrito.

**Comprobación:** 2 clics en *1984* → Header "🛒 2" y "Tienes 2 en el carrito"; al recargar
se mantiene; `/book/999` muestra el aviso.
**Commit:** `47809d0`

### Paso 5 — Carrito visible en el catálogo y en el detalle (15-dic-2026)

**Objetivo:** cumplir el requisito "carrito visible en la vista principal y en la del libro".

- `CartItem`: una línea del carrito (título, cantidad × precio, subtotal y botón "−").
- `Cart`: lista de `CartItem`, total, botones **Vaciar** e **Ir al checkout** (`useNavigate`).
  No recibe props: lo lee todo con `useCart()`, así se puede poner en cualquier vista.
- `Home` y `BookPage` se reorganizan en dos columnas (`.with-cart`): contenido + carrito.
- **Decisión de diseño:** el carrito tiene "−" pero **no "+"**. El enunciado dice que solo se
  añade desde la vista del libro; un "+" en el carrito sería otra forma de añadir.

**Comprobación:** *El principito* ×2 + *Dune* ×1 → total 38,00 €; "−" → 29,50 €;
"Vaciar" → carrito vacío y Header "🛒 0"; en la ficha de *Rayuela* también aparece el carrito.
**Commit:** `30ae6f8`

### Paso 6 — Login, sesión y rutas protegidas (15-dic-2026)

**Objetivo:** iniciar sesión sin registro y proteger las vistas de checkout y perfil.
Requisito literal del enunciado: *"Cuando se inicia sesión correctamente, se redirige a la vista de perfil."*

- `data/users.js`: 3 **usuarios de prueba generados con IA** (datos ficticios: emails
  `@example.com`, teléfonos `600 000 00X`).
- `context/AuthContext.js` + `context/AuthProvider.jsx`: mismo patrón que el carrito.
  Guarda `user` (o `null`), expone `login(email, password)` → `true/false`, `logout()` e
  `isAuthenticated`. La sesión se guarda en `localStorage` **sin la contraseña**.
- `hooks/useAuth.js`: **segundo custom hook**, acceso a la sesión desde cualquier componente.
- `components/ProtectedRoute`: ruta "guardiana". Si hay sesión pinta la vista hija con
  `<Outlet />`; si no, `<Navigate to="/login" replace />`.
- `AppRouter`: `/checkout` y `/profile` cuelgan de `<Route element={<ProtectedRoute />}>`.
- `Login`: formulario controlado (`useState` para email, contraseña y error),
  `e.preventDefault()` para que el navegador no recargue la página, mensaje de error y
  botones con los **usuarios de prueba** (para la demo y para quien corrija). Si ya hay sesión,
  redirige directamente al perfil.
- `Profile`: datos del usuario con avatar de iniciales. Los últimos 5 pedidos llegan en el Paso 7.
- `Header`: renderizado condicional, "Hola, Lucía · Cerrar sesión" o "Iniciar sesión".
- `App`: `AuthProvider` envuelve a `CartProvider` y al router.

**Comprobación:** `/profile` sin sesión → `/login`; contraseña mala → "Email o contraseña
incorrectos."; usuario de prueba → `/profile` con sus datos; la sesión guardada no contiene la
contraseña; "Cerrar sesión" → `/home` y la sesión se borra (tras corregir el error 5).

---

## 2. Errores e incidencias

| # | Paso | Qué pasó (síntoma) | Causa | Solución | Lección |
|---|------|--------------------|-------|----------|---------|
| 1 | 3 | Repositorio equivocado: se iba a subir el código al repo de otra asignatura | Confusión entre `relatospapel-front` (versión antigua, solo de referencia), `relatos-papel-prototipo` (asignatura Plataformas) y el nuevo proyecto | Crear un repo nuevo y exclusivo: `relatos-papel-react` | Un repo por entrega, con un nombre que no se parezca a los demás |
| 2 | 4 | Aviso del linter: `react(only-export-components): Fast refresh only works when a file only exports components` | `CartContext.jsx` exportaba un componente (`CartProvider`) **y** un objeto (el contexto). El recargado en caliente de Vite solo funciona bien si un `.jsx` exporta solo componentes | Separar en `CartContext.js` (el contexto) y `CartProvider.jsx` (el componente) | No ignorar los avisos del linter: suelen explicar el problema y su arreglo |
| 3 | 4 | Tras separar el archivo, **pantalla en blanco** en `/book/3`. En la consola: `404 (Not Found) … /src/context/CartContext.jsx` | El servidor de Vite seguía en marcha y tenía en caché el archivo antiguo `CartContext.jsx`, que ya no existía. El código era correcto (el build pasaba) | Reiniciar el servidor de desarrollo (`npm run dev -- --force`, que además vacía la caché) | Si se borra o renombra un archivo y la página se queda en blanco, mirar la consola del navegador y reiniciar `npm run dev` |
| 4 | 4 | `git commit` falló con `error: pathspec 'no' did not match any file(s)` | Windows PowerShell 5.1 rompe los argumentos que contienen comillas dobles al pasarlos a programas externos; el mensaje llevaba `"libro no encontrado"` | Escribir el mensaje en un archivo y usar `git commit -F archivo.txt` | En PowerShell 5.1, mensajes de commit largos o con comillas → `-F` |
| 5 | 6 | Al pulsar "Cerrar sesión" **desde el perfil**, se acababa en `/login` en vez de en `/home` (desde la tienda funcionaba bien) | React Router 7 aplica los cambios de URL dentro de `startTransition` (prioridad baja); `logout()` es una actualización normal (urgente). React pintaba primero "sin sesión" **aún en `/profile`**, y `ProtectedRoute` redirigía a `/login` antes de que llegara la navegación a `/home`. Se confirmó leyendo el código de `BrowserRouter` en `node_modules/react-router` | Hacer las dos cosas dentro del mismo `startTransition(() => { navigate('/home'); logout() })`: React las aplica juntas en un único render | El orden de las llamadas no garantiza el orden de los renders: React agrupa las actualizaciones por prioridad. Probar siempre los flujos desde las rutas protegidas |

---

## 3. Fuentes: libros, imágenes y herramientas

### 3.1 Libros del catálogo

Los títulos son **obras reales y conocidas**, elegidas por la IA (Claude) al generar los datos
de prueba (prompt en [`registro-ia.md`](registro-ia.md)). Se incluyen solo como datos de ejemplo
de una tienda ficticia; no se reproduce texto de los libros.

| id | Obra | Autor | Primera edición |
|----|------|-------|-----------------|
| 1 | *Cien años de soledad* | Gabriel García Márquez | Editorial Sudamericana, Buenos Aires, 1967 |
| 2 | *El ingenioso hidalgo don Quijote de la Mancha* | Miguel de Cervantes | Juan de la Cuesta, Madrid, 1605 (1.ª parte) |
| 3 | *1984* (*Nineteen Eighty-Four*) | George Orwell | Secker & Warburg, Londres, 1949 |
| 4 | *La sombra del viento* | Carlos Ruiz Zafón | Planeta, Barcelona, 2001 |
| 5 | *Rayuela* | Julio Cortázar | Editorial Sudamericana, Buenos Aires, 1963 |
| 6 | *El nombre del viento* (*The Name of the Wind*) | Patrick Rothfuss | DAW Books, Nueva York, 2007 |
| 7 | *Ficciones* | Jorge Luis Borges | Sur, Buenos Aires, 1944 |
| 8 | *Orgullo y prejuicio* (*Pride and Prejudice*) | Jane Austen | T. Egerton, Londres, 1813 |
| 9 | *Dune* | Frank Herbert | Chilton Books, Filadelfia, 1965 |
| 10 | *La casa de los espíritus* | Isabel Allende | Plaza & Janés, Barcelona, 1982 |
| 11 | *El principito* (*Le Petit Prince*) | Antoine de Saint-Exupéry | Reynal & Hitchcock, Nueva York, 1943 |
| 12 | *Crimen y castigo* (*Преступление и наказание*) | Fiódor Dostoyevski | *El mensajero ruso* (*Русский вестник*), por entregas, 1866 |

**Qué es real y qué es inventado en `data/books.js`:**

| Campo | Origen |
|-------|--------|
| Título, autor, año | Reales (año de la primera edición) |
| Género | Clasificación orientativa hecha por la IA |
| Páginas | **Orientativo**: varía según la edición; no corresponde a una edición concreta |
| Precio | **Inventado** (tienda ficticia) |
| Sinopsis | **Redactada por la IA** (texto propio, no copiado de editoriales ni contraportadas) |
| Color | **Inventado**, para dibujar la portada (ver 3.2) |

### 3.1 bis Usuarios de prueba

`data/users.js` contiene **3 personas ficticias generadas con IA** (nombres, direcciones y
géneros favoritos inventados). Para que no puedan coincidir con datos reales: los emails usan
el dominio `example.com`, reservado para ejemplos por el estándar
[RFC 2606](https://www.rfc-editor.org/rfc/rfc2606), y los teléfonos siguen el patrón `600 000 00X`.

### 3.2 Imágenes y portadas

- **No se usa ninguna imagen externa.** Las portadas se generan con CSS en el componente
  `BookCover`: un rectángulo con el color del campo `color` y el título y autor encima.
  Ventajas: no hay problemas de derechos de autor de portadas reales, no hay enlaces rotos y la
  app carga más rápido.
- El icono del carrito es el emoji Unicode **🛒** (U+1F6D2), no una imagen.
- `public/favicon.svg` es el que trae por defecto la plantilla de Vite.

### 3.3 Herramientas y documentación

| Herramienta | Uso |
|-------------|-----|
| [React 19](https://react.dev/) | Librería de interfaz: componentes y hooks |
| [React Router 7](https://reactrouter.com/) | Rutas, `useParams`, `useNavigate`, `Outlet`, `NavLink` |
| [Vite 8](https://vite.dev/) | Servidor de desarrollo y build |
| [Sass](https://sass-lang.com/) | Estilos (`.scss`) |
| [Oxlint](https://oxc.rs/) | Linter |
| Claude (Anthropic), mediante Claude Code | Generación de los datos de prueba y asistencia en el código, explicado paso a paso; ver [`registro-ia.md`](registro-ia.md) |
| Repositorio propio `Lex-Luna/relatospapel-front` | Versión anterior del autor, usada como guía (ver 3.4). El código de este repo se ha escrito de nuevo desde cero |

### 3.4 Comparación con la versión anterior (`relatospapel-front`)

| Aspecto | Versión anterior | Esta versión | Motivo |
|---------|------------------|--------------|--------|
| Header en las rutas | Repetido en cada `<Route>` | Una sola vez en `Layout` + `<Outlet />` | No repetir código; rutas anidadas |
| Carrito: dónde vive el estado | El hook `useCart` guarda el estado y el contexto lo reparte | `CartProvider` guarda el estado y `useCart` lo lee | Las dos son válidas; así `useCart` es un acceso ligero y el Provider es la única fuente de verdad |
| Añadir al carrito | `book.amount = 1` **modificaba el objeto original** del catálogo | Se crea un objeto nuevo `{ book, quantity }` (inmutabilidad) | Mutar los datos compartidos provoca errores difíciles de ver y que React no detecte cambios |
| Cantidades | Un libro solo se podía añadir una vez ("En el carrito") | Se puede añadir varias veces; el carrito muestra cantidades | Más realista para una tienda |
| Login, perfil, rutas protegidas | No existían | `AuthProvider`, `useAuth`, `ProtectedRoute` | Requisitos del enunciado |
| Moneda | `$` | `€` | Tienda en España |
| **Se reutiliza** | `useRedirect` (landing → `/home` tras unos segundos, se cancela con clic o tecla) y el patrón del checkout (`alert` → vaciar → navegar) | Paso 7 | Ya cumplían el enunciado |

---

## 4. Componentes

El enunciado pide un mínimo de **10 componentes funcionales**. Hay **18 propios**
(9 reutilizables + 2 proveedores de contexto + 7 vistas), más `App` y `AppRouter`.

| Componente | Tipo | Archivo | Hooks que usa | Paso |
|------------|------|---------|---------------|------|
| `Layout` | Plantilla | `components/Layout/` | — (usa `<Outlet />`) | 2 |
| `Header` | Navegación | `components/Header/` | `useCart`, `useAuth`, `useNavigate` | 2, 4, 6 |
| `BookCover` | Presentacional | `components/BookCover/` | — | 3 |
| `BookCard` | Presentacional | `components/BookCard/` | — | 3 |
| `BookList` | Presentacional | `components/BookList/` | — | 3 |
| `SearchBar` | Controlado | `components/SearchBar/` | — | 3 |
| `CartProvider` | Proveedor de contexto | `context/CartProvider.jsx` | `useState`, `useEffect` | 4 |
| `Cart` | Con estado global | `components/Cart/` | `useCart`, `useNavigate` | 5 |
| `CartItem` | Presentacional | `components/CartItem/` | — | 5 |
| `AuthProvider` | Proveedor de contexto | `context/AuthProvider.jsx` | `useState`, `useEffect` | 6 |
| `ProtectedRoute` | Guardián de rutas | `components/ProtectedRoute/` | `useAuth` | 6 |
| `Landing` | Vista | `pages/Landing/` | — | 2 |
| `Login` | Vista | `pages/Login/` | `useState` ×3, `useNavigate`, `useAuth` | 2, 6 |
| `Home` | Vista | `pages/Home/` | `useState` ×3, `useEffect` | 2, 3, 5 |
| `BookPage` | Vista | `pages/BookPage/` | `useParams`, `useNavigate`, `useCart` | 2, 4, 5 |
| `Checkout` | Vista | `pages/Checkout/` | — (pendiente) | 2 |
| `Profile` | Vista | `pages/Profile/` | `useAuth` | 2, 6 |
| `NotFound` | Vista | `pages/NotFound/` | — | 2 |
| `App` | Raíz | `App.jsx` | — | 1, 4, 6 |
| `AppRouter` | Router | `router/AppRouter.jsx` | — | 2 |

---

## 5. Hooks

El enunciado pide **`useState`, `useEffect`, `useContext` y al menos 1 custom hook**.

| Hook | Origen | Dónde | Para qué |
|------|--------|-------|----------|
| `useState` | React | `Home`, `Login`, `CartProvider`, `AuthProvider` | Guardar datos que, al cambiar, vuelven a pintar el componente |
| `useEffect` | React | `Home` (con `[]`), `CartProvider` (con `[items]`), `AuthProvider` (con `[user]`) | Ejecutar código después de pintar: cargar datos una vez y guardar el carrito y la sesión en `localStorage` cada vez que cambian |
| `useContext` | React | Dentro de `useCart` y `useAuth` | Leer los contextos del carrito y de la sesión |
| `useParams` | React Router | `BookPage` | Leer el `:id` de la URL |
| `useNavigate` | React Router | `BookPage`, `Cart`, `Login`, `Header` | Navegar desde código ("Volver", "Ir al checkout", tras el login, tras cerrar sesión) |
| **`useCart`** | **Custom hook propio** | `Header`, `BookPage`, `Cart` | Acceso al carrito desde cualquier componente, con error claro si falta el Provider |
| **`useAuth`** | **Custom hook propio** | `Header`, `Login`, `Profile`, `ProtectedRoute` | Acceso a la sesión (`user`, `login`, `logout`) desde cualquier componente |

No es un hook pero conviene explicarlo: **`startTransition`** (React), usado en `Header` para
que el cierre de sesión y la navegación se apliquen en el mismo render (ver error 5).

**Pendiente (Paso 7):** tercer custom hook `useRedirect`, reutilizado de la versión anterior,
para que la landing redirija sola a `/home` tras unos segundos.

---

## 6. Pendiente

- [ ] **Paso 7** — Checkout (alert → vaciar carrito → ir a principal, en ese orden) y perfil con los últimos 5 pedidos
- [ ] **Paso 8** — Estilos generados con IA
- [ ] **Paso 9** — Despliegue en Vercel
- [ ] Vídeo-memoria (≤ 20 min, MP4 en OneDrive UNIR) y `.7z` de entrega
