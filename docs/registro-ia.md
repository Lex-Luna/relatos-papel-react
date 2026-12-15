# Registro de uso de IA — Relatos de Papel

El enunciado exige usar IA (mínimo para el CSS y los datos de prueba) y contar en el vídeo:
los prompts, el % de aciertos/fallos, las líneas generadas y el tiempo ahorrado.
Este archivo se va rellenando en cada paso para tener los datos a mano al grabar.

| # | Fecha | Qué | Herramienta | Prompt (resumen) | Líneas generadas | ¿Acertó? / Correcciones | Tiempo ahorrado (estim.) |
|---|-------|-----|-------------|------------------|------------------|--------------------------|--------------------------|
| 1 | 15-dic-2026 | Datos mock (`src/data/books.js`) | Claude (Claude Code) | Ver prompt 1 | ~155 | ✅ Sí, sin cambios | ~30 min |
| 2 | 15-dic-2026 | Paso 4: `CartContext.js`, `CartProvider.jsx`, `useCart.js`, `BookPage.jsx`, contador del `Header` | Claude (Claude Code) | "Crea el contexto del carrito con persistencia en localStorage, un custom hook useCart y la vista de detalle del libro, explicando cada hook" | ~165 | ⚠️ Casi: el linter avisó de que un `.jsx` exportaba contexto y componente → se separó en dos archivos (ver `guion.md`, error 2) | ~1 h |
| 3 | 15-dic-2026 | Paso 5: `Cart.jsx`, `CartItem.jsx`, columnas en `Home`/`BookPage` | Claude (Claude Code) | "Haz el carrito visible en la vista principal y en la del libro, sin permitir añadir desde el carrito" | ~95 | ✅ Sí; solo hubo que corregir la sangría de `BookPage` | ~40 min |
| 4 | 15-dic-2026 | `docs/guion.md` (diario de desarrollo) | Claude (Claude Code) | "Guion con los pasos, errores y soluciones, fuentes de libros e imágenes citadas, componentes y hooks" | ~230 | ✅ Sí; se corrigió el recuento de componentes | ~1 h |

## Prompt 1 — Datos de prueba

> Genera un catálogo de 12 libros para una tienda online en React. Formato: array de objetos JS
> exportado por defecto. Campos: id (string), title, author, year, genre, pages, price (número en €),
> color (hex oscuro para pintar la portada con CSS, que contraste con texto blanco) y synopsis
> (1-2 frases en español, sin spoilers). Mezcla clásicos en español y traducidos, varios géneros
> y precios entre 8 y 25 €. Que haya dos con el mismo género para poder probar filtros.

**Revisión humana:** comprobar que autores y años son correctos y que las sinopsis no tienen spoilers.
