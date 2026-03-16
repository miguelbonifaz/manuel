const empleados = [
  { nombre: 'Ana Torres', rol: 'Cajera', email: 'ana.torres@cafeboutique.mx', turno: 'AM (08:00–16:00)', estado: 'activo' },
  { nombre: 'Luis Paredes', rol: 'Cajero', email: 'luis.paredes@cafeboutique.mx', turno: 'PM (16:00–23:00)', estado: 'activo' },
  { nombre: 'Carmen Vera', rol: 'Administradora', email: 'carmen.vera@cafeboutique.mx', turno: 'Completo', estado: 'activo' },
  { nombre: 'Diego Morales', rol: 'Cajero', email: 'diego.morales@cafeboutique.mx', turno: 'AM (08:00–16:00)', estado: 'inactivo' },
  { nombre: 'Sofía Ramos', rol: 'Supervisora', email: 'sofia.ramos@cafeboutique.mx', turno: 'AM (08:00–16:00)', estado: 'activo' },
  { nombre: 'Roberto Espinoza', rol: 'Cajero', email: 'roberto.e@cafeboutique.mx', turno: 'PM (16:00–23:00)', estado: 'activo' },
]

export default function Empleados() {
  const activos = empleados.filter(e => e.estado === 'activo').length

  return (
    <>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>{activos} activos de {empleados.length} empleados</div>
      <div className="tx-panel">
        <table>
          <thead>
            <tr>
              <th>Empleado</th><th>Rol</th><th>Email</th><th>Turno</th><th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {empleados.map(e => (
              <tr key={e.email}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 30, height: 30, borderRadius: 8,
                      background: e.estado === 'activo' ? 'linear-gradient(135deg, var(--accent), var(--accent2))' : 'var(--surface3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 700, color: e.estado === 'activo' ? '#fff' : 'var(--muted)',
                      flexShrink: 0,
                    }}>
                      {e.nombre.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span style={{ fontWeight: 500 }}>{e.nombre}</span>
                  </div>
                </td>
                <td>{e.rol}</td>
                <td style={{ fontSize: 12, color: 'var(--muted)' }}>{e.email}</td>
                <td className="mono" style={{ fontSize: 11 }}>{e.turno}</td>
                <td>
                  <span className={`badge ${e.estado === 'activo' ? 'b-paid' : 'b-void'}`}>
                    {e.estado === 'activo' ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
