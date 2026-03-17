const inventario = [
  {
    producto: "Café americano",
    stock: 120,
    minStock: 50,
    ultimoRestock: "2026-03-14",
  },
  {
    producto: "Capuchino",
    stock: 85,
    minStock: 40,
    ultimoRestock: "2026-03-14",
  },
  { producto: "Latte", stock: 60, minStock: 30, ultimoRestock: "2026-03-12" },
  {
    producto: "Croissant",
    stock: 12,
    minStock: 20,
    ultimoRestock: "2026-03-15",
  },
  {
    producto: "Torta de jamón",
    stock: 8,
    minStock: 15,
    ultimoRestock: "2026-03-13",
  },
  {
    producto: "Jugo de naranja",
    stock: 45,
    minStock: 25,
    ultimoRestock: "2026-03-14",
  },
  {
    producto: "Pastel de chocolate",
    stock: 5,
    minStock: 10,
    ultimoRestock: "2026-03-10",
  },
  {
    producto: "Ensalada César",
    stock: 18,
    minStock: 10,
    ultimoRestock: "2026-03-15",
  },
  { producto: "Brownie", stock: 30, minStock: 15, ultimoRestock: "2026-03-14" },
  { producto: "Concha", stock: 22, minStock: 20, ultimoRestock: "2026-03-13" },
];

export default function Inventario() {
  const lowStock = inventario.filter((i) => i.stock < i.minStock).length;

  return (
    <>
      <div className="metrics-3">
        <div className="metric">
          <div className="m-header">
            <div className="m-icon blue">
              <svg viewBox="0 0 24 24">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
              </svg>
            </div>
            <div className="m-label">Total productos</div>
          </div>
          <div className="m-value">{inventario.length}</div>
        </div>
        <div className="metric">
          <div className="m-header">
            <div className="m-icon amber">
              <svg viewBox="0 0 24 24">
                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
            <div className="m-label">Stock bajo</div>
          </div>
          <div className="m-value" style={{ color: "var(--red)" }}>
            {lowStock}
          </div>
          <span className="delta down">Requieren reposición</span>
        </div>
        <div className="metric">
          <div className="m-header">
            <div className="m-icon green">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className="m-label">Último restock</div>
          </div>
          <div className="m-value">15 Mar</div>
        </div>
      </div>

      <div className="tx-panel">
        <div className="panel-hd">
          <span className="panel-title">Control de inventario</span>
          <span className="panel-chip">TIEMPO REAL</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th className="col-count">Stock actual</th>
              <th className="col-count">Stock mínimo</th>
              <th className="col-status">Estado</th>
              <th className="col-date">Último restock</th>
            </tr>
          </thead>
          <tbody>
            {inventario.map((i) => {
              const isLow = i.stock < i.minStock;
              return (
                <tr key={i.producto}>
                  <td className="cell-strong">{i.producto}</td>
                  <td className="mono col-count">{i.stock}</td>
                  <td className="mono col-count">{i.minStock}</td>
                  <td className="col-status">
                    <span className={`badge ${isLow ? "b-void" : "b-paid"}`}>
                      {isLow ? "Bajo" : "OK"}
                    </span>
                  </td>
                  <td className="mono col-date">{i.ultimoRestock}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="mobile-cards">
          {inventario.map((i) => {
            const isLow = i.stock < i.minStock;
            return (
              <div className="m-card" key={i.producto}>
                <div className="m-card-header">
                  <span className="m-card-title">{i.producto}</span>
                  <span className={`badge ${isLow ? "b-void" : "b-paid"}`}>
                    {isLow ? "Bajo" : "OK"}
                  </span>
                </div>
                <div className="m-card-row">
                  <span className="m-card-label">Stock actual</span>
                  <span className="m-card-value">{i.stock}</span>
                </div>
                <div className="m-card-row">
                  <span className="m-card-label">Stock mínimo</span>
                  <span className="m-card-value">{i.minStock}</span>
                </div>
                <div className="m-card-row">
                  <span className="m-card-label">Último restock</span>
                  <span className="m-card-value">{i.ultimoRestock}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
