const facturas = [
  { folio: 'A-00047', uuid: '8A3F...B21C', fecha: '2026-03-16', cliente: 'Distribuidora del Norte SA de CV', subtotal: 5800.00, iva: 928.00, total: 6728.00, estado: 'timbrada' },
  { folio: 'A-00046', uuid: '7B2E...C43D', fecha: '2026-03-16', cliente: 'María López Hernández', subtotal: 850.00, iva: 136.00, total: 986.00, estado: 'timbrada' },
  { folio: 'A-00045', uuid: '6C1D...D54E', fecha: '2026-03-16', cliente: 'Carlos García Martínez', subtotal: 3200.00, iva: 512.00, total: 3712.00, estado: 'timbrada' },
  { folio: 'A-00044', uuid: '5D0C...E65F', fecha: '2026-03-15', cliente: 'Público en general', subtotal: 680.00, iva: 108.80, total: 788.80, estado: 'cancelada' },
  { folio: 'A-00043', uuid: '4E9B...F76A', fecha: '2026-03-15', cliente: 'Hotel Reforma SA de CV', subtotal: 12500.00, iva: 2000.00, total: 14500.00, estado: 'timbrada' },
  { folio: 'A-00042', uuid: '3F8A...A87B', fecha: '2026-03-15', cliente: 'Lucía Ramírez Flores', subtotal: 490.00, iva: 78.40, total: 568.40, estado: 'timbrada' },
  { folio: 'A-00041', uuid: '2A7B...B98C', fecha: '2026-03-14', cliente: 'Restaurante La Hacienda SA de CV', subtotal: 6400.00, iva: 1024.00, total: 7424.00, estado: 'timbrada' },
  { folio: 'A-00040', uuid: '1B6C...CA9D', fecha: '2026-03-14', cliente: 'Pedro Sánchez Vargas', subtotal: 280.00, iva: 44.80, total: 324.80, estado: 'cancelada' },
]

const badgeMap = {
  timbrada: { cls: 'b-paid', label: 'Timbrada' },
  cancelada: { cls: 'b-void', label: 'Cancelada' },
}

export default function Facturacion() {
  return (
    <>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>{facturas.length} CFDI emitidos</div>
      <div className="tx-panel">
        <table>
          <thead>
            <tr>
              <th>Folio</th><th>UUID</th><th>Fecha</th><th>Cliente</th><th>Subtotal</th><th>IVA 16%</th><th>Total</th><th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {facturas.map(f => (
              <tr key={f.folio}>
                <td className="mono">{f.folio}</td>
                <td className="mono" style={{ fontSize: 10 }}>{f.uuid}</td>
                <td className="mono">{f.fecha}</td>
                <td style={{ fontWeight: 500 }}>{f.cliente}</td>
                <td className="amt">${f.subtotal.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
                <td className="amt" style={{ color: 'var(--muted)', fontWeight: 400 }}>${f.iva.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
                <td className="amt">${f.total.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
                <td>
                  <span className={`badge ${badgeMap[f.estado].cls}`}>{badgeMap[f.estado].label}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
