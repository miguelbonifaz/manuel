const metrics = [
  { label: 'Ventas hoy',      value: '4,280', prefix: '$', delta: '↑ 12% vs ayer', type: 'up' },
  { label: 'Transacciones',   value: '47',    prefix: '',  delta: '↑ 8 más que ayer', type: 'up' },
  { label: 'Ticket promedio', value: '91',    prefix: '$', delta: '↓ 3% vs ayer', type: 'down' },
  { label: 'Efectivo en caja',value: '1,340', prefix: '$', delta: 'apertura $200', type: 'neu' },
]

export default function Metrics() {
  return (
    <div className="metrics">
      {metrics.map((m) => (
        <div className="metric" key={m.label}>
          <div className="m-label">{m.label}</div>
          <div className="m-value">
            {m.prefix && <span className="cur">{m.prefix}</span>}
            {m.value}
          </div>
          <span className={`delta ${m.type}`}>{m.delta}</span>
        </div>
      ))}
    </div>
  )
}
