# Fix Views Layout & Card Consistency

*IMPORTANT:* As you complete each task below, update this file to mark checkboxes as done - [x] for real-time progress tracking.

## Overview

Two issues across the POS dashboard views:

1. **Layout**: The `.content` area has `max-width` + `margin: 0 auto` which works for the dashboard but causes table-heavy views (Catálogo, Facturación, etc.) to appear narrow and off-center. The content should fill the available width naturally — remove the `max-width` constraint from `.content` and let individual views control their own max-width if needed.

2. **Metric cards inconsistency**: Sub-views (Inventario, ReporteVentas, CajaTurnos) render `.metric` cards with just `.m-label` + `.m-value` — missing the `.m-header` + `.m-icon` structure used in the dashboard. They also override grid columns via inline styles. These should use the same visual pattern with icons and CSS classes instead of inline overrides.

Additionally, several views use inline `style` for layout grids (ReporteProductos, Configuracion, NuevaVenta) which should use CSS classes for consistency.

## Phase 1 — Fix Content Layout

- [ ] Remove `max-width` and `margin: 0 auto` from `.content` in `index.css` — let content fill naturally
- [ ] Add CSS utility classes for common view layouts: `.view-grid-2` (2-col), `.view-grid-3` (3-col), `.view-grid-pos` (1fr 340px for NuevaVenta)
- [ ] Add responsive rules for these layout classes

## Phase 2 — Fix Metric Cards in Sub-Views

- [ ] Update `Inventario.jsx` — add icons + `.m-header` structure to its 3 metric cards, remove inline grid style, use CSS class
- [ ] Update `ReporteVentas.jsx` — add icons + `.m-header` structure to its 3 metric cards, remove inline grid style, use CSS class
- [ ] Update `CajaTurnos.jsx` — add icons + `.m-header` structure to its 3 metric cards, remove inline grid style, use CSS class

## Phase 3 — Replace Inline Layout Styles

- [ ] Update `ReporteProductos.jsx` — replace inline grid style with CSS class
- [ ] Update `Configuracion.jsx` — replace inline grid style with CSS class
- [ ] Update `NuevaVenta.jsx` — replace inline grid style with CSS class

## Phase 4 — Add `.metrics-3` CSS Class

- [ ] Add `.metrics-3` class in `index.css` for 3-column metric grids used in sub-views
- [ ] Add responsive rule: collapse to 1-column on small screens

## Phase 5 — Verify

- [ ] Run `npm run build` to ensure no compilation errors
