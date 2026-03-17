const viewActions = {
  "Panel general": ["export", "nueva-venta"],
  "Nueva venta": [],
  Catálogo: ["nuevo-producto"],
  Inventario: ["export"],
  Clientes: ["nuevo-cliente"],
  Facturación: ["export", "nuevo-cfdi"],
  Ventas: ["export"],
  Productos: ["export"],
  "Caja / Turnos": ["export"],
  Configuración: [],
  Empleados: ["nuevo-empleado"],
};

const actionConfig = {
  export: {
    label: "Exportar",
    primary: false,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
        <polyline points="7,10 12,15 17,10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
  "nueva-venta": {
    label: "Nueva venta",
    primary: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
  "nuevo-producto": {
    label: "Nuevo producto",
    primary: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
  "nuevo-cliente": {
    label: "Nuevo cliente",
    primary: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
  "nuevo-cfdi": {
    label: "Nuevo CFDI",
    primary: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
  "nuevo-empleado": {
    label: "Nuevo empleado",
    primary: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
  },
};

export default function Topbar({ title = "Panel general", onMenuToggle }) {
  const now = new Date();
  const dateStr = now
    .toLocaleDateString("es-MX", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();
  const timeStr = now.toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const actions = viewActions[title] || [];

  return (
    <div className="topbar">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          className="hamburger-btn"
          onClick={onMenuToggle}
          aria-label="Abrir menú"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div>
          <div className="page-title">{title}</div>
          <div className="page-sub">
            {dateStr} — {timeStr}
          </div>
        </div>
      </div>
      {actions.length > 0 && (
        <div className="topbar-right">
          {actions.map((key) => {
            const a = actionConfig[key];
            return (
              <button
                key={key}
                className={`tb-btn${a.primary ? " primary" : ""}`}
              >
                {a.icon}
                <span className="tb-btn-label">{a.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
