# Registro de uso de IA — Relatos de Papel

El enunciado exige usar IA (mínimo para el CSS y los datos de prueba) y contar en el vídeo:
los prompts, el % de aciertos/fallos, las líneas generadas y el tiempo ahorrado.
Este archivo se va rellenando en cada paso para tener los datos a mano al grabar.

| # | Fecha | Qué | Herramienta | Prompt (resumen) | Líneas generadas | ¿Acertó? / Correcciones | Tiempo ahorrado (estim.) |
|---|-------|-----|-------------|------------------|------------------|--------------------------|--------------------------|
| 1 | 15-dic-2026 | Datos mock (`src/data/books.js`) | Claude (Claude Code) | Ver prompt 1 | ~155 | ✅ Sí, sin cambios | ~30 min |

## Prompt 1 — Datos de prueba

> Genera un catálogo de 12 libros para una tienda online en React. Formato: array de objetos JS
> exportado por defecto. Campos: id (string), title, author, year, genre, pages, price (número en €),
> color (hex oscuro para pintar la portada con CSS, que contraste con texto blanco) y synopsis
> (1-2 frases en español, sin spoilers). Mezcla clásicos en español y traducidos, varios géneros
> y precios entre 8 y 25 €. Que haya dos con el mismo género para poder probar filtros.

**Revisión humana:** comprobar que autores y años son correctos y que las sinopsis no tienen spoilers.
