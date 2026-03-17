const txs = [
  {
    folio: "#0047",
    hora: "14:38",
    cliente: "Público en general",
    metodo: "Tarjeta",
    estado: "paid",
    total: "$1,856.00",
  },
  {
    folio: "#0046",
    hora: "14:21",
    cliente: "María López Hernández",
    metodo: "Efectivo",
    estado: "paid",
    total: "$850.00",
  },
  {
    folio: "#0045",
    hora: "14:05",
    cliente: "Carlos García Martínez",
    metodo: "Transferencia",
    estado: "pend",
    total: "$3,200.00",
  },
  {
    folio: "#0044",
    hora: "13:50",
    cliente: "Público en general",
    metodo: "Tarjeta",
    estado: "void",
    total: "$680.00",
  },
  {
    folio: "#0043",
    hora: "13:32",
    cliente: "Distribuidora del Norte",
    metodo: "Transferencia",
    estado: "paid",
    total: "$5,800.00",
  },
];

const badgeMap = {
  paid: { cls: "b-paid", label: "Pagado" },
  pend: { cls: "b-pend", label: "Pendiente" },
  void: { cls: "b-void", label: "Anulado" },
};

export default function Transactions() {
  return (
    <div className="tx-panel">
      <div className="panel-hd" style={{ marginBottom: "1rem" }}>
        <span className="panel-title">Últimas transacciones</span>
        <span className="panel-chip">TIEMPO REAL</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Folio</th>
            <th>Hora</th>
            <th>Cliente</th>
            <th>Método</th>
            <th>Estado</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {txs.map((tx) => (
            <tr key={tx.folio}>
              <td className="mono">{tx.folio}</td>
              <td className="mono">{tx.hora}</td>
              <td>{tx.cliente}</td>
              <td className="mono">{tx.metodo}</td>
              <td>
                <span className={`badge ${badgeMap[tx.estado].cls}`}>
                  {badgeMap[tx.estado].label}
                </span>
              </td>
              <td className="amt">{tx.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mobile-cards">
        {txs.map((tx) => (
          <div className="m-card" key={tx.folio}>
            <div className="m-card-header">
              <span className="m-card-title">{tx.cliente}</span>
              <span className={`badge ${badgeMap[tx.estado].cls}`}>
                {badgeMap[tx.estado].label}
              </span>
            </div>
            <div className="m-card-row">
              <span className="m-card-label">Folio</span>
              <span className="m-card-value">{tx.folio}</span>
            </div>
            <div className="m-card-row">
              <span className="m-card-label">Hora</span>
              <span className="m-card-value">{tx.hora}</span>
            </div>
            <div className="m-card-row">
              <span className="m-card-label">Método</span>
              <span className="m-card-value">{tx.metodo}</span>
            </div>
            <div className="m-card-row">
              <span className="m-card-label">Total</span>
              <span className="m-card-value bold">{tx.total}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
