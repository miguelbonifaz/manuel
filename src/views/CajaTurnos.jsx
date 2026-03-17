const turnos = [
  {
    fecha: "2026-03-16",
    cajero: "Ana Torres",
    apertura: "08:00",
    cierre: "—",
    montoApertura: 3000.0,
    montoCierre: null,
    estado: "abierto",
  },
  {
    fecha: "2026-03-15",
    cajero: "Ana Torres",
    apertura: "08:00",
    cierre: "16:00",
    montoApertura: 3000.0,
    montoCierre: 24200.0,
    estado: "cerrado",
  },
  {
    fecha: "2026-03-15",
    cajero: "Luis Paredes",
    apertura: "16:00",
    cierre: "23:00",
    montoApertura: 3000.0,
    montoCierre: 17100.0,
    estado: "cerrado",
  },
  {
    fecha: "2026-03-14",
    cajero: "Ana Torres",
    apertura: "08:00",
    cierre: "16:00",
    montoApertura: 3000.0,
    montoCierre: 28800.0,
    estado: "cerrado",
  },
  {
    fecha: "2026-03-14",
    cajero: "Luis Paredes",
    apertura: "16:00",
    cierre: "23:00",
    montoApertura: 3000.0,
    montoCierre: 14900.0,
    estado: "cerrado",
  },
  {
    fecha: "2026-03-13",
    cajero: "Ana Torres",
    apertura: "08:00",
    cierre: "16:00",
    montoApertura: 3000.0,
    montoCierre: 25200.0,
    estado: "cerrado",
  },
  {
    fecha: "2026-03-13",
    cajero: "Luis Paredes",
    apertura: "16:00",
    cierre: "23:00",
    montoApertura: 3000.0,
    montoCierre: 16000.0,
    estado: "cerrado",
  },
  {
    fecha: "2026-03-12",
    cajero: "Ana Torres",
    apertura: "08:00",
    cierre: "16:00",
    montoApertura: 3000.0,
    montoCierre: 20400.0,
    estado: "cerrado",
  },
];

export default function CajaTurnos() {
  return (
    <>
      <div className="metrics-3">
        <div className="metric">
          <div className="m-header">
            <div className="m-icon green">
              <svg viewBox="0 0 24 24">
                <path d="M21 4H3a2 2 0 00-2 2v12a2 2 0 002 2h18a2 2 0 002-2V6a2 2 0 00-2-2z" />
                <circle cx="12" cy="12" r="3" />
                <path d="M2 8h2M20 8h2M2 16h2M20 16h2" />
              </svg>
            </div>
            <div className="m-label">Caja actual</div>
          </div>
          <div className="m-value">
            <span className="cur">$</span>20,400
          </div>
          <span className="delta up">Caja abierta</span>
        </div>
        <div className="metric">
          <div className="m-header">
            <div className="m-icon blue">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="m-label">Apertura</div>
          </div>
          <div className="m-value">
            <span className="cur">$</span>3,000
          </div>
          <span className="delta neu">08:00 AM</span>
        </div>
        <div className="metric">
          <div className="m-header">
            <div className="m-icon purple">
              <svg viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87" />
                <path d="M16 3.13a4 4 0 010 7.75" />
              </svg>
            </div>
            <div className="m-label">Turnos hoy</div>
          </div>
          <div className="m-value">1</div>
          <span className="delta neu">Ana Torres</span>
        </div>
      </div>

      <div className="tx-panel">
        <div className="panel-hd">
          <span className="panel-title">Historial de turnos</span>
          <span className="panel-chip">ÚLTIMOS 5 DÍAS</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-date">Fecha</th>
              <th>Cajero</th>
              <th className="col-count">Apertura</th>
              <th className="col-count">Cierre</th>
              <th className="col-price">Monto apertura</th>
              <th className="col-price">Monto cierre</th>
              <th className="col-status">Estado</th>
            </tr>
          </thead>
          <tbody>
            {turnos.map((t, i) => (
              <tr key={`${t.fecha}-${t.cajero}-${i}`}>
                <td className="mono col-date">{t.fecha}</td>
                <td className="cell-strong">{t.cajero}</td>
                <td className="mono col-count">{t.apertura}</td>
                <td className="mono col-count">{t.cierre}</td>
                <td className="amt cell-money-soft">
                  $
                  {t.montoApertura.toLocaleString("en", {
                    minimumFractionDigits: 2,
                  })}
                </td>
                <td className="amt">
                  {t.montoCierre !== null
                    ? `$${t.montoCierre.toLocaleString("en", { minimumFractionDigits: 2 })}`
                    : "—"}
                </td>
                <td className="col-status">
                  <span
                    className={`badge ${t.estado === "abierto" ? "b-pend" : "b-paid"}`}
                  >
                    {t.estado === "abierto" ? "Abierto" : "Cerrado"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mobile-cards">
          {turnos.map((t, i) => (
            <div className="m-card" key={`${t.fecha}-${t.cajero}-${i}`}>
              <div className="m-card-header">
                <span className="m-card-title">{t.cajero}</span>
                <span
                  className={`badge ${t.estado === "abierto" ? "b-pend" : "b-paid"}`}
                >
                  {t.estado === "abierto" ? "Abierto" : "Cerrado"}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Fecha</span>
                <span className="m-card-value">{t.fecha}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Horario</span>
                <span className="m-card-value">
                  {t.apertura} — {t.cierre}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Apertura</span>
                <span className="m-card-value">
                  $
                  {t.montoApertura.toLocaleString("en", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Cierre</span>
                <span className="m-card-value bold">
                  {t.montoCierre !== null
                    ? `$${t.montoCierre.toLocaleString("en", { minimumFractionDigits: 2 })}`
                    : "—"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
