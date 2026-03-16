const turnos = [
  { fecha: '2026-03-16', cajero: 'Ana Torres', apertura: '08:00', cierre: '—', montoApertura: 3000.00, montoCierre: null, estado: 'abierto' },
  { fecha: '2026-03-15', cajero: 'Ana Torres', apertura: '08:00', cierre: '16:00', montoApertura: 3000.00, montoCierre: 24200.00, estado: 'cerrado' },
  { fecha: '2026-03-15', cajero: 'Luis Paredes', apertura: '16:00', cierre: '23:00', montoApertura: 3000.00, montoCierre: 17100.00, estado: 'cerrado' },
  { fecha: '2026-03-14', cajero: 'Ana Torres', apertura: '08:00', cierre: '16:00', montoApertura: 3000.00, montoCierre: 28800.00, estado: 'cerrado' },
  { fecha: '2026-03-14', cajero: 'Luis Paredes', apertura: '16:00', cierre: '23:00', montoApertura: 3000.00, montoCierre: 14900.00, estado: 'cerrado' },
  { fecha: '2026-03-13', cajero: 'Ana Torres', apertura: '08:00', cierre: '16:00', montoApertura: 3000.00, montoCierre: 25200.00, estado: 'cerrado' },
  { fecha: '2026-03-13', cajero: 'Luis Paredes', apertura: '16:00', cierre: '23:00', montoApertura: 3000.00, montoCierre: 16000.00, estado: 'cerrado' },
  { fecha: '2026-03-12', cajero: 'Ana Torres', apertura: '08:00', cierre: '16:00', montoApertura: 3000.00, montoCierre: 20400.00, estado: 'cerrado' },
]

export default function CajaTurnos() {
  return (
    <>
      <div className="metrics" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 16 }}>
        <div className="metric">
          <div className="m-label">Caja actual</div>
          <div className="m-value" style={{ fontSize: 28 }}><span className="cur">$</span>20,400</div>
          <span className="delta up">Caja abierta</span>
        </div>
        <div className="metric">
          <div className="m-label">Apertura</div>
          <div className="m-value" style={{ fontSize: 28 }}><span className="cur">$</span>3,000</div>
          <span className="delta neu">08:00 AM</span>
        </div>
        <div className="metric">
          <div className="m-label">Turnos hoy</div>
          <div className="m-value" style={{ fontSize: 28 }}>1</div>
          <span className="delta neu">Ana Torres</span>
        </div>
      </div>

      <div className="tx-panel">
        <div className="panel-hd" style={{ marginBottom: '1rem' }}>
          <span className="panel-title">Historial de turnos</span>
          <span className="panel-chip">ÚLTIMOS 5 DÍAS</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Fecha</th><th>Cajero</th><th>Apertura</th><th>Cierre</th><th>Monto apertura</th><th>Monto cierre</th><th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {turnos.map((t, i) => (
              <tr key={`${t.fecha}-${t.cajero}-${i}`}>
                <td className="mono">{t.fecha}</td>
                <td style={{ fontWeight: 500 }}>{t.cajero}</td>
                <td className="mono">{t.apertura}</td>
                <td className="mono">{t.cierre}</td>
                <td className="amt" style={{ fontWeight: 400 }}>${t.montoApertura.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
                <td className="amt">{t.montoCierre !== null ? `$${t.montoCierre.toLocaleString('en', { minimumFractionDigits: 2 })}` : '—'}</td>
                <td>
                  <span className={`badge ${t.estado === 'abierto' ? 'b-pend' : 'b-paid'}`}>
                    {t.estado === 'abierto' ? 'Abierto' : 'Cerrado'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
