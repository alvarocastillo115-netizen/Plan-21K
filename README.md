# Plan 21K · Ultravolcanes + Maratón El Salvador

App web con un plan de 7 semanas (30 dic 2026 → 14 feb 2027) para dos carreras de 21K:

- **Ultravolcanes 21K**, trail, domingo 24 de enero de 2027
- **Maratón El Salvador 21K**, asfalto, domingo 14 de febrero de 2027

Se corre martes, miércoles, jueves y sábado. Tren superior lunes, viernes y domingo (opcional). El plan completo está en [PLAN.md](PLAN.md).

Es una evolución de [Plan-Maraton](https://github.com/alvarocastillo115-netizen/Plan-Maraton): misma app y mismo registro, con otro plan. Si ambas se publican en el mismo dominio, hereda los ritmos y pulsos guardados, no el historial.

## Uso

- En el teléfono: https://alvarocastillo115-netizen.github.io/Plan-21K/ (Safari → Compartir → Agregar a pantalla de inicio).
- Sin internet: genera `Plan-21K.html` con `npm run standalone` y ábrelo con doble clic.
- Desarrollo: `npm ci`, `npm run dev`, `npm test`.
- `npm run plan` regenera PLAN.md; `npm run standalone` regenera `Plan-21K.html`.

## Dónde se cambia

- Fechas, carreras y ritmos iniciales: `src/config.js`
- Sesiones por día: `src/data/plan.js`
- Fuerza: `src/data/strength.js`

## Publicar

GitHub Pages sirve la rama `gh-pages`, que contiene el resultado de `npm run build` (carpeta `dist/`).
