const products = [
  { rank: 1, name: 'Café americano', pct: 100, count: 84 },
  { rank: 2, name: 'Croissant',      pct: 73,  count: 61 },
  { rank: 3, name: 'Capuchino',      pct: 60,  count: 50 },
  { rank: 4, name: 'Sandwich',       pct: 45,  count: 38 },
  { rank: 5, name: 'Jugo natural',   pct: 31,  count: 26 },
]

export default function TopProducts() {
  return (
    <div className="panel">
      <div className="panel-hd">
        <span className="panel-title">Top productos</span>
        <span className="panel-chip">UNIDADES</span>
      </div>
      {products.map((p) => (
        <div className="prod-item" key={p.rank}>
          <span className={`prod-num${p.rank === 1 ? ' top' : ''}`}>{p.rank}</span>
          <span className="prod-name">{p.name}</span>
          <div className="prod-track">
            <div className="prod-fill" style={{ width: `${p.pct}%` }} />
          </div>
          <span className="prod-cnt">{p.count}</span>
        </div>
      ))}
    </div>
  )
}
