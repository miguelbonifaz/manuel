const facturas = [
  {
    folio: "A-00047",
    uuid: "8A3F...B21C",
    fecha: "2026-03-16",
    cliente: "Distribuidora del Norte SA de CV",
    subtotal: 5800.0,
    iva: 928.0,
    total: 6728.0,
    estado: "timbrada",
  },
  {
    folio: "A-00046",
    uuid: "7B2E...C43D",
    fecha: "2026-03-16",
    cliente: "María López Hernández",
    subtotal: 850.0,
    iva: 136.0,
    total: 986.0,
    estado: "timbrada",
  },
  {
    folio: "A-00045",
    uuid: "6C1D...D54E",
    fecha: "2026-03-16",
    cliente: "Carlos García Martínez",
    subtotal: 3200.0,
    iva: 512.0,
    total: 3712.0,
    estado: "timbrada",
  },
  {
    folio: "A-00044",
    uuid: "5D0C...E65F",
    fecha: "2026-03-15",
    cliente: "Público en general",
    subtotal: 680.0,
    iva: 108.8,
    total: 788.8,
    estado: "cancelada",
  },
  {
    folio: "A-00043",
    uuid: "4E9B...F76A",
    fecha: "2026-03-15",
    cliente: "Hotel Reforma SA de CV",
    subtotal: 12500.0,
    iva: 2000.0,
    total: 14500.0,
    estado: "timbrada",
  },
  {
    folio: "A-00042",
    uuid: "3F8A...A87B",
    fecha: "2026-03-15",
    cliente: "Lucía Ramírez Flores",
    subtotal: 490.0,
    iva: 78.4,
    total: 568.4,
    estado: "timbrada",
  },
  {
    folio: "A-00041",
    uuid: "2A7B...B98C",
    fecha: "2026-03-14",
    cliente: "Restaurante La Hacienda SA de CV",
    subtotal: 6400.0,
    iva: 1024.0,
    total: 7424.0,
    estado: "timbrada",
  },
  {
    folio: "A-00040",
    uuid: "1B6C...CA9D",
    fecha: "2026-03-14",
    cliente: "Pedro Sánchez Vargas",
    subtotal: 280.0,
    iva: 44.8,
    total: 324.8,
    estado: "cancelada",
  },
];

const badgeMap = {
  timbrada: { cls: "b-paid", label: "Timbrada" },
  cancelada: { cls: "b-void", label: "Cancelada" },
};

export default function Facturacion() {
  return (
    <>
      <div className="view-meta">
        <div className="view-summary">
          <strong>{facturas.length}</strong> CFDI emitidos
        </div>
      </div>
      <div className="tx-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-code">Folio</th>
              <th className="col-code">UUID</th>
              <th className="col-date">Fecha</th>
              <th>Cliente</th>
              <th className="col-price">Subtotal</th>
              <th className="col-price">IVA 16%</th>
              <th className="col-price">Total</th>
              <th className="col-status">Estado</th>
            </tr>
          </thead>
          <tbody>
            {facturas.map((f) => (
              <tr key={f.folio}>
                <td className="mono col-code">{f.folio}</td>
                <td className="mono col-code" style={{ fontSize: 10 }}>
                  {f.uuid}
                </td>
                <td className="mono col-date">{f.fecha}</td>
                <td className="cell-strong">{f.cliente}</td>
                <td className="amt">
                  $
                  {f.subtotal.toLocaleString("en", {
                    minimumFractionDigits: 2,
                  })}
                </td>
                <td
                  className="amt cell-money-soft"
                >
                  ${f.iva.toLocaleString("en", { minimumFractionDigits: 2 })}
                </td>
                <td className="amt">
                  ${f.total.toLocaleString("en", { minimumFractionDigits: 2 })}
                </td>
                <td className="col-status">
                  <span className={`badge ${badgeMap[f.estado].cls}`}>
                    {badgeMap[f.estado].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mobile-cards">
          {facturas.map((f) => (
            <div className="m-card" key={f.folio}>
              <div className="m-card-header">
                <span className="m-card-title">{f.cliente}</span>
                <span className={`badge ${badgeMap[f.estado].cls}`}>
                  {badgeMap[f.estado].label}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Folio</span>
                <span className="m-card-value">{f.folio}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">UUID</span>
                <span className="m-card-value">{f.uuid}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Fecha</span>
                <span className="m-card-value">{f.fecha}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Subtotal</span>
                <span className="m-card-value">
                  $
                  {f.subtotal.toLocaleString("en", {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">IVA 16%</span>
                <span className="m-card-value">
                  ${f.iva.toLocaleString("en", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Total</span>
                <span className="m-card-value bold">
                  ${f.total.toLocaleString("en", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
