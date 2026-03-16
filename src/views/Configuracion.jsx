export default function Configuracion() {
  return (
    <div className="view-grid-2">
      <div className="panel">
        <div className="panel-hd">
          <span className="panel-title">Información del negocio</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Field label="Razón social" value="Café Boutique SA de CV" />
          <Field label="RFC" value="CBO180515QR3" />
          <Field
            label="Dirección"
            value="Av. Insurgentes Sur 1234, Col. Del Valle, CDMX"
          />
          <Field label="Teléfono" value="55 1234 5678" />
          <Field label="Email" value="admin@cafeboutique.mx" />
        </div>
      </div>

      <div className="panel">
        <div className="panel-hd">
          <span className="panel-title">Configuración fiscal (SAT)</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Field label="Tarifa IVA" value="16%" />
          <Field label="Régimen fiscal" value="601 — General de Ley PM" />
          <Field label="Uso de CFDI" value="G03 — Gastos en general" />
          <Field label="Serie / Folio" value="A — Autoincremental" />
          <Field label="Certificado CSD" value="Vigente hasta 2028-05-15" />
        </div>
      </div>

      <div className="panel">
        <div className="panel-hd">
          <span className="panel-title">Recibos e impresión</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Field label="Impresora" value="Epson TM-T20III" />
          <Field label="Ancho papel" value="80mm" />
          <Field label="Logo en recibo" value="Sí" />
          <Field label="Mensaje pie" value="Gracias por su compra" />
        </div>
      </div>

      <div className="panel">
        <div className="panel-hd">
          <span className="panel-title">Terminal</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Field label="Nombre terminal" value="Terminal 01" />
          <Field label="Sucursal" value="Del Valle — CDMX" />
          <Field label="Moneda" value="MXN ($)" />
          <Field label="Zona horaria" value="America/Mexico_City" />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "var(--muted)",
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 500,
          color: "var(--text)",
          padding: "8px 12px",
          background: "var(--surface2)",
          border: "1px solid var(--border)",
          borderRadius: 6,
        }}
      >
        {value}
      </div>
    </div>
  );
}
