const navItems = [
  {
    section: "Principal",
    items: [
      {
        label: "Panel general",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        ),
      },
      {
        label: "Nueva venta",
        badge: "+",
        icon: (
          <svg viewBox="0 0 24 24">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 001.98 1.61h9.72a2 2 0 001.98-1.71l1.62-9.29H6" />
          </svg>
        ),
      },
    ],
  },
  {
    section: "Gestión",
    items: [
      {
        label: "Catálogo",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
            <path d="M16 3H8L6 7h12l-2-4z" />
          </svg>
        ),
      },
      {
        label: "Inventario",
        badge: "3",
        icon: (
          <svg viewBox="0 0 24 24">
            <path d="M3 3h18v4H3zM3 10h18v4H3zM3 17h18v4H3z" />
          </svg>
        ),
      },
      {
        label: "Clientes",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
          </svg>
        ),
      },
      {
        label: "Facturación",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14,2 14,8 20,8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        ),
      },
    ],
  },
  {
    section: "Reportes",
    items: [
      {
        label: "Ventas",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        ),
      },
      {
        label: "Productos",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        ),
      },
      {
        label: "Caja / Turnos",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <rect x="1" y="4" width="22" height="16" rx="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
        ),
      },
    ],
  },
  {
    section: "Sistema",
    items: [
      {
        label: "Configuración",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.07 4.93A10 10 0 1 0 4.93 19.07 10 10 0 0 0 19.07 4.93z" />
          </svg>
        ),
      },
      {
        label: "Empleados",
        badge: null,
        icon: (
          <svg viewBox="0 0 24 24">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
            <circle cx="9" cy="7" r="4" />
          </svg>
        ),
      },
    ],
  },
];

export default function Sidebar({ active, onNav, open, onClose }) {
  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`sidebar${open ? " open" : ""}`}>
        <div className="sidebar-logo">
          <div className="logo-mark">
            <svg viewBox="0 0 24 24">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
              <path d="M9 12h6M9 16h4" />
            </svg>
          </div>
          <div>
            <div className="logo-text">VENTA·POS</div>
            <div className="logo-sub">Terminal 01 — CDMX</div>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Cerrar menú"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="caja-pill">
          <div className="caja-dot"></div>
          <span className="caja-txt">Caja abierta</span>
          <span className="caja-time">08:00</span>
        </div>

        {navItems.map((group, gi) => (
          <div key={gi}>
            {gi === 2 && <div className="sb-divider" />}
            {gi === 3 && <div className="sb-divider" />}
            <div className="sb-section">
              <div className="sb-label">{group.section}</div>
              {group.items.map((item) => (
                <div
                  key={item.label}
                  className={`nav-item${active === item.label ? " active" : ""}`}
                  onClick={() => onNav(item.label)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {item.label}
                  {item.badge && (
                    <span className="nav-badge">{item.badge}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="sidebar-footer">
          <div className="user-row">
            <div className="user-avatar">AT</div>
            <div>
              <div className="user-name">Ana Torres</div>
              <div className="user-role">Cajera · Turno AM</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
