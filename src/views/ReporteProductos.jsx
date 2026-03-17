const topProductos = [
  {
    nombre: "Café americano",
    categoria: "Bebidas",
    unidades: 584,
    ingresos: 20440.0,
  },
  {
    nombre: "Croissant",
    categoria: "Panadería",
    unidades: 427,
    ingresos: 12810.0,
  },
  {
    nombre: "Capuchino",
    categoria: "Bebidas",
    unidades: 350,
    ingresos: 17500.0,
  },
  {
    nombre: "Torta de jamón",
    categoria: "Comida",
    unidades: 266,
    ingresos: 17290.0,
  },
  {
    nombre: "Jugo de naranja",
    categoria: "Bebidas",
    unidades: 182,
    ingresos: 6370.0,
  },
  {
    nombre: "Ensalada César",
    categoria: "Comida",
    unidades: 156,
    ingresos: 13260.0,
  },
  { nombre: "Latte", categoria: "Bebidas", unidades: 148, ingresos: 8140.0 },
  {
    nombre: "Pastel de chocolate",
    categoria: "Postres",
    unidades: 130,
    ingresos: 7150.0,
  },
  { nombre: "Brownie", categoria: "Postres", unidades: 115, ingresos: 4600.0 },
  {
    nombre: "Chilaquiles",
    categoria: "Comida",
    unidades: 98,
    ingresos: 7350.0,
  },
];

const categorias = [
  { nombre: "Bebidas", unidades: 1264, ingresos: 52450.0, pct: 42 },
  { nombre: "Comida", unidades: 520, ingresos: 37900.0, pct: 33 },
  { nombre: "Panadería", unidades: 449, ingresos: 14180.0, pct: 12 },
  { nombre: "Postres", unidades: 245, ingresos: 11750.0, pct: 13 },
];

export default function ReporteProductos() {
  const maxUnidades = topProductos[0].unidades;

  return (
    <>
      <div className="panels-row">
        <div className="tx-panel">
          <div className="panel-hd">
            <span className="panel-title">Top de productos por semana</span>
            <span className="panel-chip">UNIDADES</span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th className="col-rank">#</th>
                <th>Producto</th>
                <th className="col-code">Categoría</th>
                <th className="col-count">Unidades</th>
                <th className="col-price">Ingresos</th>
              </tr>
            </thead>
            <tbody>
              {topProductos.map((p, i) => (
                <tr key={p.nombre}>
                  <td
                    className="mono col-rank"
                    style={{ color: i === 0 ? "var(--accent)" : undefined }}
                  >
                    {i + 1}
                  </td>
                  <td className="cell-strong">{p.nombre}</td>
                  <td className="cell-muted">{p.categoria}</td>
                  <td className="col-count">
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                      <div
                        style={{
                          width: 60,
                          height: 3,
                          background: "var(--surface3)",
                          borderRadius: 99,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${(p.unidades / maxUnidades) * 100}%`,
                            background: "var(--accent)",
                            borderRadius: 99,
                          }}
                        />
                      </div>
                      <span className="mono" style={{ fontSize: 12 }}>
                        {p.unidades}
                      </span>
                    </div>
                  </td>
                  <td className="amt">
                    $
                    {p.ingresos.toLocaleString("en", {
                      minimumFractionDigits: 2,
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mobile-cards">
            {topProductos.map((p, i) => (
              <div className="m-card" key={p.nombre}>
                <div className="m-card-header">
                  <span className="m-card-title">
                    #{i + 1} {p.nombre}
                  </span>
                </div>
                <div className="m-card-row">
                  <span className="m-card-label">Categoría</span>
                  <span className="m-card-value">{p.categoria}</span>
                </div>
                <div className="m-card-row">
                  <span className="m-card-label">Unidades</span>
                  <span className="m-card-value">{p.unidades}</span>
                </div>
                <div className="m-card-row">
                  <span className="m-card-label">Ingresos</span>
                  <span className="m-card-value bold">
                    $
                    {p.ingresos.toLocaleString("en", {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-hd">
            <span className="panel-title">Por categoría</span>
            <span className="panel-chip">SEMANA</span>
          </div>
          {categorias.map((c) => (
            <div key={c.nombre} style={{ marginBottom: 14 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--text)",
                  }}
                >
                  {c.nombre}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--text)",
                  }}
                >
                  {c.pct}%
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 6,
                  background: "var(--surface3)",
                  borderRadius: 99,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${c.pct}%`,
                    background: "var(--accent)",
                    borderRadius: 99,
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 4,
                  fontSize: 11,
                  color: "var(--muted)",
                }}
              >
                <span>{c.unidades} uds</span>
                <span>
                  $
                  {c.ingresos.toLocaleString("en", {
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
