const inventario = [
  { producto: 'Café americano', stock: 120, minStock: 50, ultimoRestock: '2026-03-14' },
  { producto: 'Capuchino', stock: 85, minStock: 40, ultimoRestock: '2026-03-14' },
  { producto: 'Latte', stock: 60, minStock: 30, ultimoRestock: '2026-03-12' },
  { producto: 'Croissant', stock: 12, minStock: 20, ultimoRestock: '2026-03-15' },
  { producto: 'Torta de jamón', stock: 8, minStock: 15, ultimoRestock: '2026-03-13' },
  { producto: 'Jugo de naranja', stock: 45, minStock: 25, ultimoRestock: '2026-03-14' },
  { producto: 'Pastel de chocolate', stock: 5, minStock: 10, ultimoRestock: '2026-03-10' },
  { producto: 'Ensalada César', stock: 18, minStock: 10, ultimoRestock: '2026-03-15' },
  { producto: 'Brownie', stock: 30, minStock: 15, ultimoRestock: '2026-03-14' },
  { producto: 'Concha', stock: 22, minStock: 20, ultimoRestock: '2026-03-13' },
]

export default function Inventario() {
  const lowStock = inventario.filter(i => i.stock < i.minStock).length

  return (
    <>
      <div className="metrics" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 16 }}>
        <div className="metric">
          <div className="m-label">Total productos</div>
          <div className="m-value" style={{ fontSize: 28 }}>{inventario.length}</div>
        </div>
        <div className="metric">
          <div className="m-label">Stock bajo</div>
          <div className="m-value" style={{ fontSize: 28, color: 'var(--red)' }}>{lowStock}</div>
          <span className="delta down">Requieren reposición</span>
        </div>
        <div className="metric">
          <div className="m-label">Último restock</div>
          <div className="m-value" style={{ fontSize: 28 }}>15 Mar</div>
        </div>
      </div>

      <div className="tx-panel">
        <div className="panel-hd" style={{ marginBottom: '1rem' }}>
          <span className="panel-title">Control de inventario</span>
          <span className="panel-chip">TIEMPO REAL</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Producto</th><th>Stock actual</th><th>Stock mínimo</th><th>Estado</th><th>Último restock</th>
            </tr>
          </thead>
          <tbody>
            {inventario.map(i => {
              const isLow = i.stock < i.minStock
              return (
                <tr key={i.producto}>
                  <td style={{ fontWeight: 500 }}>{i.producto}</td>
                  <td className="mono">{i.stock}</td>
                  <td className="mono">{i.minStock}</td>
                  <td>
                    <span className={`badge ${isLow ? 'b-void' : 'b-paid'}`}>
                      {isLow ? 'Bajo' : 'OK'}
                    </span>
                  </td>
                  <td className="mono">{i.ultimoRestock}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}
