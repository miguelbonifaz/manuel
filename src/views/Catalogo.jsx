const productos = [
  { sku: 'BEB-001', nombre: 'Café americano', categoria: 'Bebidas', precio: 35.00, estado: 'Activo' },
  { sku: 'BEB-002', nombre: 'Capuchino', categoria: 'Bebidas', precio: 50.00, estado: 'Activo' },
  { sku: 'BEB-003', nombre: 'Latte', categoria: 'Bebidas', precio: 55.00, estado: 'Activo' },
  { sku: 'BEB-004', nombre: 'Jugo de naranja', categoria: 'Bebidas', precio: 35.00, estado: 'Activo' },
  { sku: 'BEB-005', nombre: 'Té verde', categoria: 'Bebidas', precio: 30.00, estado: 'Inactivo' },
  { sku: 'PAN-001', nombre: 'Croissant', categoria: 'Panadería', precio: 30.00, estado: 'Activo' },
  { sku: 'PAN-002', nombre: 'Concha', categoria: 'Panadería', precio: 15.00, estado: 'Activo' },
  { sku: 'COM-001', nombre: 'Torta de jamón', categoria: 'Comida', precio: 65.00, estado: 'Activo' },
  { sku: 'COM-002', nombre: 'Ensalada César', categoria: 'Comida', precio: 85.00, estado: 'Activo' },
  { sku: 'COM-003', nombre: 'Chilaquiles', categoria: 'Comida', precio: 75.00, estado: 'Activo' },
  { sku: 'POS-001', nombre: 'Pastel de chocolate', categoria: 'Postres', precio: 55.00, estado: 'Activo' },
  { sku: 'POS-002', nombre: 'Brownie', categoria: 'Postres', precio: 40.00, estado: 'Inactivo' },
]

export default function Catalogo() {
  return (
    <>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>{productos.length} productos registrados</div>
      <div className="tx-panel">
        <table>
          <thead>
            <tr>
              <th>SKU</th><th>Producto</th><th>Categoría</th><th>Precio</th><th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {productos.map(p => (
              <tr key={p.sku}>
                <td className="mono">{p.sku}</td>
                <td style={{ fontWeight: 500 }}>{p.nombre}</td>
                <td>{p.categoria}</td>
                <td className="amt">${p.precio.toFixed(2)}</td>
                <td>
                  <span className={`badge ${p.estado === 'Activo' ? 'b-paid' : 'b-void'}`}>
                    {p.estado}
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
