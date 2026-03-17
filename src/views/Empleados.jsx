const empleados = [
  {
    nombre: "Ana Torres",
    rol: "Cajera",
    email: "ana.torres@cafeboutique.mx",
    turno: "AM (08:00–16:00)",
    estado: "activo",
  },
  {
    nombre: "Luis Paredes",
    rol: "Cajero",
    email: "luis.paredes@cafeboutique.mx",
    turno: "PM (16:00–23:00)",
    estado: "activo",
  },
  {
    nombre: "Carmen Vera",
    rol: "Administradora",
    email: "carmen.vera@cafeboutique.mx",
    turno: "Completo",
    estado: "activo",
  },
  {
    nombre: "Diego Morales",
    rol: "Cajero",
    email: "diego.morales@cafeboutique.mx",
    turno: "AM (08:00–16:00)",
    estado: "inactivo",
  },
  {
    nombre: "Sofía Ramos",
    rol: "Supervisora",
    email: "sofia.ramos@cafeboutique.mx",
    turno: "AM (08:00–16:00)",
    estado: "activo",
  },
  {
    nombre: "Roberto Espinoza",
    rol: "Cajero",
    email: "roberto.e@cafeboutique.mx",
    turno: "PM (16:00–23:00)",
    estado: "activo",
  },
];

export default function Empleados() {
  const activos = empleados.filter((e) => e.estado === "activo").length;

  return (
    <>
      <div className="view-meta">
        <div className="view-summary">
          <strong>{activos}</strong> activos de {empleados.length} empleados
        </div>
      </div>
      <div className="tx-panel">
        <table className="data-table">
          <thead>
            <tr>
              <th>Empleado</th>
              <th className="col-code">Rol</th>
              <th className="col-email">Email</th>
              <th className="col-shift">Turno</th>
              <th className="col-status">Estado</th>
            </tr>
          </thead>
          <tbody>
            {empleados.map((e) => (
              <tr key={e.email}>
                <td>
                  <div className="cell-stack">
                    <div
                      className={`employee-avatar${e.estado === "activo" ? "" : " inactive"}`}
                    >
                      {e.nombre
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <span className="cell-strong cell-ellipsis">{e.nombre}</span>
                  </div>
                </td>
                <td>{e.rol}</td>
                <td className="cell-muted cell-ellipsis">{e.email}</td>
                <td className="mono col-shift" style={{ fontSize: 11 }}>
                  {e.turno}
                </td>
                <td className="col-status">
                  <span
                    className={`badge ${e.estado === "activo" ? "b-paid" : "b-void"}`}
                  >
                    {e.estado === "activo" ? "Activo" : "Inactivo"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mobile-cards">
          {empleados.map((e) => (
            <div className="m-card" key={e.email}>
              <div className="m-card-header">
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 7,
                      background:
                        e.estado === "activo"
                          ? "linear-gradient(135deg, var(--accent), var(--accent2))"
                          : "var(--surface3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 10,
                      fontWeight: 700,
                      color: e.estado === "activo" ? "#fff" : "var(--muted)",
                      flexShrink: 0,
                    }}
                  >
                    {e.nombre
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <span className="m-card-title">{e.nombre}</span>
                </div>
                <span
                  className={`badge ${e.estado === "activo" ? "b-paid" : "b-void"}`}
                >
                  {e.estado === "activo" ? "Activo" : "Inactivo"}
                </span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Rol</span>
                <span className="m-card-value">{e.rol}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Email</span>
                <span className="m-card-value">{e.email}</span>
              </div>
              <div className="m-card-row">
                <span className="m-card-label">Turno</span>
                <span className="m-card-value">{e.turno}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
