export default function Topbar() {
  const now = new Date()
  const dateStr = now.toLocaleDateString('es-EC', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric'
  }).toUpperCase()
  const timeStr = now.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="topbar">
      <div>
        <div className="page-title">Panel general</div>
        <div className="page-sub">{dateStr} — {timeStr}</div>
      </div>
      <div className="topbar-right">
        <button className="tb-btn">
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Exportar
        </button>
        <button className="tb-btn primary">
          <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Nueva venta
        </button>
      </div>
    </div>
  )
}
