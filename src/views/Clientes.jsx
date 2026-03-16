const clientes = [
  { nombre: 'María López Hernández', rfc: 'LOHM850312AB1', email: 'maria.lopez@email.com', telefono: '55 1234 5678', compras: 18500.00 },
  { nombre: 'Carlos García Martínez', rfc: 'GAMC900715CD3', email: 'carlos.g@email.com', telefono: '55 2345 6789', compras: 42300.50 },
  { nombre: 'Distribuidora del Norte SA de CV', rfc: 'DNO980101QR5', email: 'compras@delnorte.mx', telefono: '81 3456 7890', compras: 125000.00 },
  { nombre: 'Lucía Ramírez Flores', rfc: 'RAFL880923EF7', email: 'lucia.r@email.com', telefono: '33 4567 8901', compras: 8200.00 },
  { nombre: 'Restaurante La Hacienda SA de CV', rfc: 'RHA050510GH2', email: 'info@lahacienda.mx', telefono: '55 5678 9012', compras: 186000.00 },
  { nombre: 'Pedro Sánchez Vargas', rfc: 'SAVP910408IJ4', email: 'pedro.s@email.com', telefono: '55 6789 0123', compras: 12500.75 },
  { nombre: 'Ana Belén Torres Ruiz', rfc: 'TORA870216KL6', email: 'anabelen@email.com', telefono: '33 7890 1234', compras: 31000.00 },
  { nombre: 'Hotel Reforma SA de CV', rfc: 'HRE120301MN8', email: 'admin@hotelreforma.mx', telefono: '55 8901 2345', compras: 245000.00 },
]

export default function Clientes() {
  return (
    <>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>{clientes.length} clientes registrados</div>
      <div className="tx-panel">
        <table>
          <thead>
            <tr>
              <th>Cliente</th><th>RFC</th><th>Email</th><th>Teléfono</th><th>Total compras</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map(c => (
              <tr key={c.rfc}>
                <td style={{ fontWeight: 500 }}>{c.nombre}</td>
                <td className="mono">{c.rfc}</td>
                <td style={{ color: 'var(--muted)', fontSize: 12 }}>{c.email}</td>
                <td className="mono">{c.telefono}</td>
                <td className="amt">${c.compras.toLocaleString('en', { minimumFractionDigits: 2 })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
