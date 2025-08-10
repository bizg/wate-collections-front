import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2 px-3 py-2 rounded-md hover:bg-green-50 ${
    isActive ? "text-brand bg-green-50 font-medium" : "text-gray-700"
  }`;

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 shrink-0 border-r bg-white min-h-screen p-4 space-y-6 relative">
      <div className="flex items-center gap-2 px-2">
        <Logo />
        <span className="font-semibold text-lg">EcoCollect</span>
      </div>

      <nav className="space-y-1">
        <NavLink to="/" className={linkClass}>
          Panel de Control
        </NavLink>
        <NavLink to="/waste/new" className={linkClass}>
          Recolección de Residuos
        </NavLink>
        <NavLink to="/waste" className={linkClass}>
          Mis Solicitudes
        </NavLink>
        <NavLink to="/rewards" className={linkClass}>
          Puntos y Recompensas
        </NavLink>
        <NavLink to="/reports" className={linkClass}>
          Informes
        </NavLink>
        <NavLink to="/settings" className={linkClass}>
          Configuración
        </NavLink>
      </nav>

      <div className="absolute bottom-6 left-4 right-4">
        <div className="flex items-center gap-3 px-2 py-2 rounded-md">
          <div className="h-9 w-9 rounded-full bg-green-100 text-brand flex items-center justify-center font-semibold">
            {user?.fullName?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="text-sm">
            <div className="font-medium">{user?.fullName || "Usuario"}</div>
            <div className="text-gray-500">{user?.email || ""}</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full text-sm text-left px-2 py-2 rounded-md hover:bg-gray-50 text-gray-700"
        >
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
