import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Metrics from "./components/Metrics";
import SalesChart from "./components/SalesChart";
import TopProducts from "./components/TopProducts";
import Transactions from "./components/Transactions";
import FooterInfo from "./components/FooterInfo";
import NuevaVenta from "./views/NuevaVenta";
import Catalogo from "./views/Catalogo";
import Inventario from "./views/Inventario";
import Clientes from "./views/Clientes";
import Facturacion from "./views/Facturacion";
import ReporteVentas from "./views/ReporteVentas";
import ReporteProductos from "./views/ReporteProductos";
import CajaTurnos from "./views/CajaTurnos";
import Configuracion from "./views/Configuracion";
import Empleados from "./views/Empleados";
import { viewMeta } from "./config/viewMeta";

function Dashboard() {
  return (
    <>
      <Metrics />
      <div className="panels-row">
        <SalesChart />
        <TopProducts />
      </div>
      <Transactions />
      <FooterInfo />
    </>
  );
}

const views = {
  "Panel general": Dashboard,
  "Nueva venta": NuevaVenta,
  Catálogo: Catalogo,
  Inventario: Inventario,
  Clientes: Clientes,
  Facturación: Facturacion,
  Ventas: ReporteVentas,
  Productos: ReporteProductos,
  "Caja / Turnos": CajaTurnos,
  Configuración: Configuracion,
  Empleados: Empleados,
};

export default function App() {
  const [active, setActive] = useState("Panel general");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const View = views[active] || Dashboard;
  const meta = viewMeta[active] || {
    heading: active,
    subheading: "Vista operativa",
    actions: [],
  };

  function handleNav(label) {
    setActive(label);
    setSidebarOpen(false);
  }

  return (
    <div className="app">
      <Sidebar
        active={active}
        onNav={handleNav}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="main">
        <Topbar
          title={meta.heading}
          subtitle={meta.subheading}
          actions={meta.actions}
          onMenuToggle={() => setSidebarOpen(true)}
        />
        <div className="content">
          <View />
        </div>
      </div>
    </div>
  );
}
