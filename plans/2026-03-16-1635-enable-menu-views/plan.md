# Enable All Menu Views in POS Dashboard

*IMPORTANT:* As you complete each task below, update this file to mark checkboxes as done - [x] for real-time progress tracking.

## Overview

The POS dashboard currently renders only the "Panel general" (dashboard) view regardless of which sidebar menu item is selected. The `active` state is already tracked in `App.jsx` but no conditional rendering exists. This feature will create dedicated view components for all 10 remaining menu items and wire up the routing in `App.jsx`.

## Phase 1 — Create View Components with Mock Data

- [x] Create `src/views/NuevaVenta.jsx` — POS-style cart with product grid, cart sidebar, totals
- [x] Create `src/views/Catalogo.jsx` — Product catalog table with columns: SKU, name, category, price, status
- [x] Create `src/views/Inventario.jsx` — Stock table with columns: product, stock, min stock, status (low/ok), last restock date
- [x] Create `src/views/Clientes.jsx` — Customer list table with columns: name, ID/RUC, email, phone, total purchases
- [x] Create `src/views/Facturacion.jsx` — Invoice list with columns: number, date, client, subtotal, IVA, total, status (emitida/anulada)
- [x] Create `src/views/ReporteVentas.jsx` — Sales report with date range, summary metrics, and sales table
- [x] Create `src/views/ReporteProductos.jsx` — Products report with top sellers table and category breakdown
- [x] Create `src/views/CajaTurnos.jsx` — Shift history table with columns: date, cashier, open/close time, opening amount, closing amount, difference
- [x] Create `src/views/Configuracion.jsx` — Settings form with business info, tax config, receipt preferences
- [x] Create `src/views/Empleados.jsx` — Employee list with columns: name, role, email, status (active/inactive)

## Phase 2 — Wire Up Routing in App.jsx

- [x] Update `App.jsx` to import all view components
- [x] Add view mapping object (`active` label → component)
- [x] Replace hardcoded dashboard content with conditional rendering based on `active` state
- [x] Pass `active` label to `Topbar` so the page title updates dynamically

## Phase 3 — Update Topbar

- [x] Update `Topbar.jsx` to accept and display the current page title from props

## Phase 4 — Verify

- [x] Run `npm run build` to ensure no compilation errors
