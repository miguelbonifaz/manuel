const txs = [
  { folio: '#0047', hora: '14:38', cliente: 'Consumidor final', metodo: 'Tarjeta',      estado: 'paid', total: '$128.50' },
  { folio: '#0046', hora: '14:21', cliente: 'María Lozano',     metodo: 'Efectivo',     estado: 'paid', total: '$55.00' },
  { folio: '#0045', hora: '14:05', cliente: 'Carlos Riera',     metodo: 'Transferencia',estado: 'pend', total: '$210.00' },
  { folio: '#0044', hora: '13:50', cliente: 'Consumidor final', metodo: 'Tarjeta',      estado: 'void', total: '$44.00' },
  { folio: '#0043', hora: '13:32', cliente: 'Empresa ABC',      metodo: 'Transferencia',estado: 'paid', total: '$380.00' },
]

const badgeMap = {
  paid: { cls: 'b-paid', label: 'Pagado' },
  pend: { cls: 'b-pend', label: 'Pendiente' },
  void: { cls: 'b-void', label: 'Anulado' },
}

export default function Transactions() {
  return (
    <div className="tx-panel">
      <div className="panel-hd" style={{ marginBottom: '1rem' }}>
        <span className="panel-title">Últimas transacciones</span>
        <span className="panel-chip">TIEMPO REAL</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Folio</th><th>Hora</th><th>Cliente</th>
            <th>Método</th><th>Estado</th><th>Total</th>
          </tr>
        </thead>
        <tbody>
          {txs.map((tx) => (
            <tr key={tx.folio}>
              <td className="mono">{tx.folio}</td>
              <td className="mono">{tx.hora}</td>
              <td>{tx.cliente}</td>
              <td className="mono">{tx.metodo}</td>
              <td><span className={`badge ${badgeMap[tx.estado].cls}`}>{badgeMap[tx.estado].label}</span></td>
              <td className="amt">{tx.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
