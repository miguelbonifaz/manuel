const ventasDiarias = [
  { fecha: '2026-03-16', transacciones: 47, total: 64800.00, efectivo: 27800.00, tarjeta: 23100.00, transferencia: 13900.00 },
  { fecha: '2026-03-15', transacciones: 39, total: 55200.00, efectivo: 22700.00, tarjeta: 20400.00, transferencia: 12100.00 },
  { fecha: '2026-03-14', transacciones: 52, total: 74000.00, efectivo: 31800.00, tarjeta: 27100.00, transferencia: 15100.00 },
  { fecha: '2026-03-13', transacciones: 41, total: 59300.00, efectivo: 24900.00, tarjeta: 22200.00, transferencia: 12200.00 },
  { fecha: '2026-03-12', transacciones: 35, total: 46900.00, efectivo: 19700.00, tarjeta: 16600.00, transferencia: 10600.00 },
  { fecha: '2026-03-11', transacciones: 44, total: 62800.00, efectivo: 27200.00, tarjeta: 21900.00, transferencia: 13700.00 },
  { fecha: '2026-03-10', transacciones: 38, total: 54100.00, efectivo: 23000.00, tarjeta: 19100.00, transferencia: 12000.00 },
]

export default function ReporteVentas() {
  const totalSemana = ventasDiarias.reduce((s, v) => s + v.total, 0)
  const totalTx = ventasDiarias.reduce((s, v) => s + v.transacciones, 0)
  const ticketPromedio = totalSemana / totalTx

  return (
    <>
      <div className="metrics" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 16 }}>
        <div className="metric">
          <div className="m-label">Ventas semana</div>
          <div className="m-value" style={{ fontSize: 28 }}><span className="cur">$</span>{totalSemana.toLocaleString('en')}</div>
        </div>
        <div className="metric">
          <div className="m-label">Transacciones</div>
          <div className="m-value" style={{ fontSize: 28 }}>{totalTx}</div>
        </div>
        <div className="metric">
          <div className="m-label">Ticket promedio</div>
          <div className="m-value" style={{ fontSize: 28 }}><span className="cur">$</span>{ticketPromedio.toFixed(0)}</div>
        </div>
      </div>

      <div className="tx-panel">
        <div className="panel-hd" style={{ marginBottom: '1rem' }}>
          <span className="panel-title">Ventas por día</span>
          <span className="panel-chip">ÚLTIMOS 7 DÍAS</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Fecha</th><th>Transacciones</th><th>Efectivo</th><th>Tarjeta</th><th>Transferencia</th><th>Total</th>
            </tr>
          </thead>
          <tbody>
            {ventasDiarias.map(v => (
              <tr key={v.fecha}>
                <td className="mono">{v.fecha}</td>
                <td className="mono">{v.transacciones}</td>
                <td className="amt" style={{ fontWeight: 400 }}>${v.efectivo.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
                <td className="amt" style={{ fontWeight: 400 }}>${v.tarjeta.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
                <td className="amt" style={{ fontWeight: 400 }}>${v.transferencia.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
                <td className="amt">${v.total.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
