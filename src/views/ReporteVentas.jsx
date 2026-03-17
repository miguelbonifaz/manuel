const ventasDiarias = [
  {
    fecha: "2026-03-16",
    transacciones: 47,
    total: 64800.0,
    efectivo: 27800.0,
    tarjeta: 23100.0,
    transferencia: 13900.0,
  },
  {
    fecha: "2026-03-15",
    transacciones: 39,
    total: 55200.0,
    efectivo: 22700.0,
    tarjeta: 20400.0,
    transferencia: 12100.0,
  },
  {
    fecha: "2026-03-14",
    transacciones: 52,
    total: 74000.0,
    efectivo: 31800.0,
    tarjeta: 27100.0,
    transferencia: 15100.0,
  },
  {
    fecha: "2026-03-13",
    transacciones: 41,
    total: 59300.0,
    efectivo: 24900.0,
    tarjeta: 22200.0,
    transferencia: 12200.0,
  },
  {
    fecha: "2026-03-12",
    transacciones: 35,
    total: 46900.0,
    efectivo: 19700.0,
    tarjeta: 16600.0,
    transferencia: 10600.0,
  },
  {
    fecha: "2026-03-11",
    transacciones: 44,
    total: 62800.0,
    efectivo: 27200.0,
    tarjeta: 21900.0,
    transferencia: 13700.0,
  },
  {
    fecha: "2026-03-10",
    transacciones: 38,
    total: 54100.0,
    efectivo: 23000.0,
    tarjeta: 19100.0,
    transferencia: 12000.0,
  },
];

export default function ReporteVentas() {
  const totalSemana = ventasDiarias.reduce((s, v) => s + v.total, 0);
  const totalTx = ventasDiarias.reduce((s, v) => s + v.transacciones, 0);
  const ticketPromedio = totalSemana / totalTx;

  return (
    <>
      <div className="metrics-3">
        <div className="metric">
          <div className="m-header">
            <div className="m-icon blue">
              <svg viewBox="0 0 24 24">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
              </svg>
            </div>
            <div className="m-label">Ventas semana</div>
          </div>
          <div className="m-value">
            <span className="cur">$</span>
            {totalSemana.toLocaleString("en")}
          </div>
        </div>
        <div className="metric">
          <div className="m-header">
            <div className="m-icon green">
              <svg viewBox="0 0 24 24">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <div className="m-label">Transacciones</div>
          </div>
          <div className="m-value">{totalTx}</div>
        </div>
        <div className="metric">
          <div className="m-header">
            <div className="m-icon purple">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </div>
            <div className="m-label">Ticket promedio</div>
          </div>
          <div className="m-value">
            <span className="cur">$</span>
            {ticketPromedio.toFixed(0)}
          </div>
        </div>
      </div>

      <div className="tx-panel">
        <div className="panel-hd">
          <span className="panel-title">Ventas por día</span>
          <span className="panel-chip">ÚLTIMOS 7 DÍAS</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-date">Fecha</th>
              <th className="col-count">Transacciones</th>
              <th className="col-price">Efectivo</th>
              <th className="col-price">Tarjeta</th>
              <th className="col-price">Transferencia</th>
              <th className="col-price">Total</th>
            </tr>
          </thead>
          <tbody>
            {ventasDiarias.map((v) => (
              <tr key={v.fecha}>
                <td className="mono col-date">{v.fecha}</td>
                <td className="mono col-count">{v.transacciones}</td>
                <td className="amt cell-money-soft">
                  $
                  {v.efectivo.toLocaleString("en", {
                    minimumFractionDigits: 2,
                  })}
                </td>
                <td className="amt cell-money-soft">
                  $
                  {v.tarjeta.toLocaleString("en", { minimumFractionDigits: 2 })}
                </td>
                <td className="amt cell-money-soft">
                  $
                  {v.transferencia.toLocaleString("en", {
                    minimumFractionDigits: 2,
                  })}
                </td>
                <td className="amt">
                  ${v.total.toLocaleString("en", { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mobile-cards">
          {ventasDiarias.map((v) => (
            <div className="m-card" key={v.fecha}>
              <div className="m-card-header">
                <span className="m-card-title">{v.fecha}</span>
                <span className="m-card-value bold">
                  ${v.total.toLocaleString("en", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Transacciones</span>
                <span className="m-card-value">{v.transacciones}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Efectivo</span>
                <span className="m-card-value">
                  $
                  {v.efectivo.toLocaleString("en", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Tarjeta</span>
                <span className="m-card-value">
                  $
                  {v.tarjeta.toLocaleString("en", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Transferencia</span>
                <span className="m-card-value">
                  $
                  {v.transferencia.toLocaleString("en", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
