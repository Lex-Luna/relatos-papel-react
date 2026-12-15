# Relatos de Papel 📚

SPA de una tienda online de libros hecha con **React**. Actividad 1 de la asignatura
*Desarrollo Web: Full Stack* del Máster Universitario en Ingeniería de Software y Sistemas
Informáticos (UNIR).

> 🚧 **En desarrollo.** Este README se actualiza en cada paso.

## Tecnologías

- [React 19](https://react.dev/) con componentes funcionales y hooks
- [React Router 7](https://reactrouter.com/) para la navegación
- [Vite](https://vite.dev/) como entorno de desarrollo y build
- [Sass](https://sass-lang.com/) para los estilos
- [Oxlint](https://oxc.rs/) como linter
- Despliegue previsto en [Vercel](https://vercel.com/)

## Cómo ejecutarlo

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # build de producción en dist/
npm run lint     # linter
```

## Rutas

| Ruta | Vista | Estado |
|------|-------|--------|
| `/` | Landing (bienvenida) | Marcador |
| `/login` | Login (sin registro) | Marcador |
| `/home` | Catálogo + buscador por título | ✅ Hecha |
| `/book/:id` | Detalle del libro (único sitio para añadir al carrito) | ✅ Hecha |
| `/checkout` | Checkout (protegida) | Marcador |
| `/profile` | Perfil + últimos pedidos (protegida) | Marcador |
| `*` | Página 404 | ✅ Hecha |

## Estructura

```
src/
├── components/     # Componentes reutilizables
│   ├── BookCard/       tarjeta de un libro en el listado
│   ├── BookCover/      portada dibujada con CSS
│   ├── BookList/       rejilla de tarjetas
│   ├── Cart/           carrito lateral (catálogo y detalle)
│   ├── CartItem/       una línea del carrito
│   ├── Header/         cabecera con navegación
│   ├── Layout/         plantilla con Header + <Outlet />
│   └── SearchBar/      buscador controlado
├── context/        # Estado global compartido
│   ├── CartContext.js  el contexto del carrito
│   └── CartProvider.jsx estado + funciones (añadir, quitar, vaciar), persistido en localStorage
├── data/           # Datos de prueba (mock) generados con IA
├── hooks/          # Custom hooks
│   └── useCart.js      acceso al carrito desde cualquier componente
├── pages/          # Una carpeta por vista
├── router/         # AppRouter: mapa de rutas
└── styles/         # Estilos globales (Sass)
docs/
├── guion.md        # Diario de desarrollo: pasos, errores, fuentes, componentes y hooks
└── registro-ia.md  # Registro de uso de IA (prompts y métricas)
```

## Progreso

- [x] **Paso 1** — Esqueleto del proyecto (Vite + React + Router + Sass)
- [x] **Paso 2** — Router con las 7 vistas y Layout con Header
- [x] **Paso 3** — Datos de prueba generados con IA y catálogo con buscador por título
- [x] **Paso 4** — Detalle del libro, `CartContext` y custom hook `useCart`
- [x] **Paso 5** — Carrito visible en catálogo y detalle
- [ ] **Paso 6** — Login, sesión y rutas protegidas (checkout y perfil)
- [ ] **Paso 7** — Checkout y perfil con últimos pedidos
- [ ] **Paso 8** — Estilos generados con IA
- [ ] **Paso 9** — Despliegue en Vercel

## Uso de IA

El enunciado exige usar IA para, como mínimo, los estilos y los datos de prueba.
Cada uso queda registrado (prompt, líneas generadas, aciertos y tiempo ahorrado) en
[`docs/registro-ia.md`](docs/registro-ia.md).

## Autor

Alexis Gabriel Luna Montalvo — UNIR, curso 2026-2027
