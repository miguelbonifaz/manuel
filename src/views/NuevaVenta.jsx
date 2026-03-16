const productos = [
  { id: 1, nombre: "Café americano", precio: 35.0, categoria: "Bebidas" },
  { id: 2, nombre: "Capuchino", precio: 50.0, categoria: "Bebidas" },
  { id: 3, nombre: "Latte", precio: 55.0, categoria: "Bebidas" },
  { id: 4, nombre: "Croissant", precio: 30.0, categoria: "Panadería" },
  { id: 5, nombre: "Torta de jamón", precio: 65.0, categoria: "Comida" },
  { id: 6, nombre: "Jugo de naranja", precio: 35.0, categoria: "Bebidas" },
  { id: 7, nombre: "Pastel de chocolate", precio: 55.0, categoria: "Postres" },
  { id: 8, nombre: "Ensalada César", precio: 85.0, categoria: "Comida" },
  { id: 9, nombre: "Brownie", precio: 40.0, categoria: "Postres" },
  { id: 10, nombre: "Té verde", precio: 30.0, categoria: "Bebidas" },
  { id: 11, nombre: "Concha", precio: 15.0, categoria: "Panadería" },
  { id: 12, nombre: "Chilaquiles", precio: 75.0, categoria: "Comida" },
];

import { useState } from "react";

export default function NuevaVenta() {
  const [cart, setCart] = useState([]);
  const [filtro, setFiltro] = useState("Todos");

  const categorias = ["Todos", ...new Set(productos.map((p) => p.categoria))];

  const filtered =
    filtro === "Todos"
      ? productos
      : productos.filter((p) => p.categoria === filtro);

  function addToCart(prod) {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === prod.id);
      if (exists)
        return prev.map((c) =>
          c.id === prod.id ? { ...c, qty: c.qty + 1 } : c,
        );
      return [...prev, { ...prod, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }

  function updateQty(id, delta) {
    setCart((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const newQty = c.qty + delta;
        return newQty > 0 ? { ...c, qty: newQty } : c;
      }),
    );
  }

  const subtotal = cart.reduce((s, c) => s + c.precio * c.qty, 0);
  const iva = subtotal * 0.16;
  const total = subtotal + iva;

  return (
    <div className="view-grid-pos">
      <div>
        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 16,
            flexWrap: "wrap",
          }}
        >
          {categorias.map((c) => (
            <button
              key={c}
              className={`tb-btn${filtro === c ? " primary" : ""}`}
              onClick={() => setFiltro(c)}
              style={{ fontSize: 12, padding: "5px 12px" }}
            >
              {c}
            </button>
          ))}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: 10,
          }}
        >
          {filtered.map((p) => (
            <div
              key={p.id}
              onClick={() => addToCart(p)}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: 16,
                cursor: "pointer",
                transition: "border-color 0.12s, box-shadow 0.12s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.boxShadow = "var(--shadow-sm)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "var(--muted)",
                  marginBottom: 6,
                }}
              >
                {p.categoria}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--text)",
                  marginBottom: 4,
                }}
              >
                {p.nombre}
              </div>
              <div
                style={{
                  fontFamily: "var(--display)",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "var(--accent)",
                }}
              >
                ${p.precio.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: 20,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            fontSize: 14,
            fontWeight: 700,
            fontFamily: "var(--display)",
            marginBottom: 16,
            color: "var(--text)",
          }}
        >
          Carrito
        </div>

        <div style={{ flex: 1, overflowY: "auto" }}>
          {cart.length === 0 && (
            <div
              style={{
                color: "var(--muted)",
                fontSize: 13,
                textAlign: "center",
                marginTop: 40,
              }}
            >
              Agrega productos para comenzar
            </div>
          )}
          {cart.map((c) => (
            <div
              key={c.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 0",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--text)",
                  }}
                >
                  {c.nombre}
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>
                  ${c.precio.toFixed(2)} c/u
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <button
                  onClick={() => updateQty(c.id, -1)}
                  style={{
                    width: 24,
                    height: 24,
                    border: "1px solid var(--border)",
                    borderRadius: 4,
                    background: "var(--surface2)",
                    cursor: "pointer",
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  -
                </button>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    minWidth: 20,
                    textAlign: "center",
                  }}
                >
                  {c.qty}
                </span>
                <button
                  onClick={() => updateQty(c.id, 1)}
                  style={{
                    width: 24,
                    height: 24,
                    border: "1px solid var(--border)",
                    borderRadius: 4,
                    background: "var(--surface2)",
                    cursor: "pointer",
                    fontSize: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  +
                </button>
              </div>
              <div
                style={{
                  fontFamily: "var(--display)",
                  fontSize: 13,
                  fontWeight: 700,
                  minWidth: 56,
                  textAlign: "right",
                }}
              >
                ${(c.precio * c.qty).toFixed(2)}
              </div>
              <button
                onClick={() => removeFromCart(c.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--red)",
                  fontSize: 16,
                  padding: 2,
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: 12,
            marginTop: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              color: "var(--muted)",
              marginBottom: 4,
            }}
          >
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              color: "var(--muted)",
              marginBottom: 8,
            }}
          >
            <span>IVA 16%</span>
            <span>${iva.toFixed(2)}</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "var(--display)",
              fontSize: 20,
              fontWeight: 700,
              color: "var(--text)",
            }}
          >
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            className="tb-btn primary"
            style={{
              width: "100%",
              justifyContent: "center",
              marginTop: 12,
              padding: "10px 0",
              fontSize: 14,
            }}
          >
            Cobrar
          </button>
        </div>
      </div>
    </div>
  );
}
