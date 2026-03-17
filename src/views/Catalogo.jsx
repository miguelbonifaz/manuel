const productos = [
  {
    sku: "BEB-001",
    nombre: "Café americano",
    categoria: "Bebidas",
    precio: 35.0,
    estado: "Activo",
  },
  {
    sku: "BEB-002",
    nombre: "Capuchino",
    categoria: "Bebidas",
    precio: 50.0,
    estado: "Activo",
  },
  {
    sku: "BEB-003",
    nombre: "Latte",
    categoria: "Bebidas",
    precio: 55.0,
    estado: "Activo",
  },
  {
    sku: "BEB-004",
    nombre: "Jugo de naranja",
    categoria: "Bebidas",
    precio: 35.0,
    estado: "Activo",
  },
  {
    sku: "BEB-005",
    nombre: "Té verde",
    categoria: "Bebidas",
    precio: 30.0,
    estado: "Inactivo",
  },
  {
    sku: "PAN-001",
    nombre: "Croissant",
    categoria: "Panadería",
    precio: 30.0,
    estado: "Activo",
  },
  {
    sku: "PAN-002",
    nombre: "Concha",
    categoria: "Panadería",
    precio: 15.0,
    estado: "Activo",
  },
  {
    sku: "COM-001",
    nombre: "Torta de jamón",
    categoria: "Comida",
    precio: 65.0,
    estado: "Activo",
  },
  {
    sku: "COM-002",
    nombre: "Ensalada César",
    categoria: "Comida",
    precio: 85.0,
    estado: "Activo",
  },
  {
    sku: "COM-003",
    nombre: "Chilaquiles",
    categoria: "Comida",
    precio: 75.0,
    estado: "Activo",
  },
  {
    sku: "POS-001",
    nombre: "Pastel de chocolate",
    categoria: "Postres",
    precio: 55.0,
    estado: "Activo",
  },
  {
    sku: "POS-002",
    nombre: "Brownie",
    categoria: "Postres",
    precio: 40.0,
    estado: "Inactivo",
  },
];

export default function Catalogo() {
  return (
    <>
      <div className="view-meta">
        <div className="view-summary">
          <strong>{productos.length}</strong> productos registrados
        </div>
      </div>
      <div className="tx-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-code">SKU</th>
              <th>Producto</th>
              <th className="col-code">Categoría</th>
              <th className="col-price">Precio</th>
              <th className="col-status">Estado</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.sku}>
                <td className="mono col-code">{p.sku}</td>
                <td className="cell-strong">{p.nombre}</td>
                <td className="cell-ellipsis">{p.categoria}</td>
                <td className="amt">${p.precio.toFixed(2)}</td>
                <td className="col-status">
                  <span
                    className={`badge ${p.estado === "Activo" ? "b-paid" : "b-void"}`}
                  >
                    {p.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mobile-cards">
          {productos.map((p) => (
            <div className="m-card" key={p.sku}>
              <div className="m-card-header">
                <span className="m-card-title">{p.nombre}</span>
                <span
                  className={`badge ${p.estado === "Activo" ? "b-paid" : "b-void"}`}
                >
                  {p.estado}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">SKU</span>
                <span className="m-card-value">{p.sku}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Categoría</span>
                <span className="m-card-value">{p.categoria}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Precio</span>
                <span className="m-card-value bold">
                  ${p.precio.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
