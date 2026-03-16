const cards = [
  {
    label: 'Cajero', value: 'Ana Torres',
    icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>,
    bg: 'rgba(37,99,235,0.08)', color: 'var(--accent)',
  },
  {
    label: 'Turno', value: '08:00 — 16:00',
    icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>,
    bg: 'var(--green-bg)', color: 'var(--green)',
  },
  {
    label: 'Sucursal', value: 'Del Valle — CDMX',
    icon: <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
    bg: 'var(--purple-bg)', color: 'var(--purple)',
  },
  {
    label: 'Último sync', value: 'hace 2 min',
    icon: <svg viewBox="0 0 24 24"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg>,
    bg: 'var(--amber-bg)', color: 'var(--amber)',
  },
]

export default function FooterInfo() {
  return (
    <div className="foot-row">
      {cards.map((c) => (
        <div className="foot-card" key={c.label}>
          <div className="foot-icon" style={{ background: c.bg }}>
            <svg viewBox="0 0 24 24" style={{ stroke: c.color }}>
              {c.icon.props.children}
            </svg>
          </div>
          <div>
            <div className="foot-label">{c.label}</div>
            <div className="foot-val">{c.value}</div>
          </div>
        </div>
      ))}
      <button className="close-btn">Cerrar caja →</button>
    </div>
  )
}
