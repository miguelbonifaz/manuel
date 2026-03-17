const clientes = [
  {
    nombre: "María López Hernández",
    rfc: "LOHM850312AB1",
    email: "maria.lopez@email.com",
    telefono: "55 1234 5678",
    compras: 18500.0,
  },
  {
    nombre: "Carlos García Martínez",
    rfc: "GAMC900715CD3",
    email: "carlos.g@email.com",
    telefono: "55 2345 6789",
    compras: 42300.5,
  },
  {
    nombre: "Distribuidora del Norte SA de CV",
    rfc: "DNO980101QR5",
    email: "compras@delnorte.mx",
    telefono: "81 3456 7890",
    compras: 125000.0,
  },
  {
    nombre: "Lucía Ramírez Flores",
    rfc: "RAFL880923EF7",
    email: "lucia.r@email.com",
    telefono: "33 4567 8901",
    compras: 8200.0,
  },
  {
    nombre: "Restaurante La Hacienda SA de CV",
    rfc: "RHA050510GH2",
    email: "info@lahacienda.mx",
    telefono: "55 5678 9012",
    compras: 186000.0,
  },
  {
    nombre: "Pedro Sánchez Vargas",
    rfc: "SAVP910408IJ4",
    email: "pedro.s@email.com",
    telefono: "55 6789 0123",
    compras: 12500.75,
  },
  {
    nombre: "Ana Belén Torres Ruiz",
    rfc: "TORA870216KL6",
    email: "anabelen@email.com",
    telefono: "33 7890 1234",
    compras: 31000.0,
  },
  {
    nombre: "Hotel Reforma SA de CV",
    rfc: "HRE120301MN8",
    email: "admin@hotelreforma.mx",
    telefono: "55 8901 2345",
    compras: 245000.0,
  },
];

export default function Clientes() {
  return (
    <>
      <div className="view-meta">
        <div className="view-summary">
          <strong>{clientes.length}</strong> clientes registrados
        </div>
      </div>
      <div className="tx-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th className="col-code">RFC</th>
              <th className="col-email">Email</th>
              <th className="col-code">Teléfono</th>
              <th className="col-price">Total compras</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.rfc}>
                <td className="cell-strong">{c.nombre}</td>
                <td className="mono col-code">{c.rfc}</td>
                <td className="cell-muted cell-ellipsis">{c.email}</td>
                <td className="mono col-code">{c.telefono}</td>
                <td className="amt">
                  $
                  {c.compras.toLocaleString("en", { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mobile-cards">
          {clientes.map((c) => (
            <div className="m-card" key={c.rfc}>
              <div className="m-card-header">
                <span className="m-card-title">{c.nombre}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">RFC</span>
                <span className="m-card-value">{c.rfc}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Email</span>
                <span className="m-card-value">{c.email}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Teléfono</span>
                <span className="m-card-value">{c.telefono}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Total compras</span>
                <span className="m-card-value bold">
                  $
                  {c.compras.toLocaleString("en", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
