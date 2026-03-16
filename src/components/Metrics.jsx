const metrics = [
  {
    label: 'Ventas hoy', value: '64,800', prefix: '$', delta: '↑ 12% vs ayer', type: 'up',
    icon: <svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
    variant: 'blue',
  },
  {
    label: 'Transacciones', value: '47', prefix: '', delta: '↑ 8 más que ayer', type: 'up',
    icon: <svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
    variant: 'green',
  },
  {
    label: 'Ticket promedio', value: '1,379', prefix: '$', delta: '↓ 3% vs ayer', type: 'down',
    icon: <svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
    variant: 'purple',
  },
  {
    label: 'Efectivo en caja', value: '20,400', prefix: '$', delta: 'apertura $3,000', type: 'neu',
    icon: <svg viewBox="0 0 24 24"><path d="M21 4H3a2 2 0 00-2 2v12a2 2 0 002 2h18a2 2 0 002-2V6a2 2 0 00-2-2z"/><circle cx="12" cy="12" r="3"/><path d="M2 8h2M20 8h2M2 16h2M20 16h2"/></svg>,
    variant: 'amber',
  },
]

export default function Metrics() {
  return (
    <div className="metrics">
      {metrics.map((m) => (
        <div className="metric" key={m.label}>
          <div className="m-header">
            <div className={`m-icon ${m.variant}`}>{m.icon}</div>
            <div className="m-label">{m.label}</div>
          </div>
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
