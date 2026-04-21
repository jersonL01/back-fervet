import {
  Dog,
  LayoutDashboard,
  Settings,
  Users,
  LogOut,
  Calendar,
  Activity,
  Stethoscope,
  Wallet,
  Package,
  BellRing
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Swal from "sweetalert2";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/panel" },
  { name: "Clientes", icon: Users, path: "/clientes" },
  { name: "Mascotas", icon: Dog, path: "/mascotas" },
  { name: "Consultas", icon: Stethoscope, path: "/consultas" },
  { name: "Reservas", icon: Calendar, path: "/reservas" },
  { name: "Hospitalizados", icon: Activity, path: "/hospitalizados" },
  { name: "Inventario", icon: Package, path: "/inventario" },
  { name: "Finanzas", icon: Wallet, path: "/finanzas" },
  { name: "Recordatorios", icon: BellRing, path: "/recordatorios" },
  { name: "Usuarios", icon: Users, path: "/user" },
  { name: "Configuración", icon: Settings, path: "/configuracion" },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await Swal.fire({
      icon: "question",
      title: "Cerrar sesión",
      text: "¿Estás seguro de que deseas cerrar sesión?",
      showCancelButton: true,
      confirmButtonText: "Sí, cerrar sesión",
      cancelButtonText: "No",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <aside className="hidden h-screen w-72 flex-col justify-between border-r border-purple-200/30 bg-gradient-to-b from-[#2b0f3a] via-[#3b1457] to-[#5b1e78] px-6 py-6 text-white shadow-2xl lg:flex">
      <div className="flex h-full flex-col overflow-hidden">
        <div className="mb-8 flex shrink-0 items-center gap-3">
          <div>
            <h1 className="text-lg font-bold tracking-wide">Fervet</h1>
            <p className="text-sm text-pink-100/80">Panel veterinaria</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto pr-2 pb-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-pink-500/20 hover:[&::-webkit-scrollbar-thumb]:bg-pink-500/40">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-left transition-all duration-300 ${isActive
                    ? "bg-gradient-to-r from-pink-400 to-fuchsia-500 text-white shadow-lg"
                    : "text-pink-100/80 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
          <div className="mb-3 flex items-center gap-2">
            <LogOut className="h-5 w-5 text-pink-300" />
            <p className="text-sm font-medium text-pink-100">Cerrar sesión</p>
          </div>

          <button
            onClick={handleLogout}
            className="mt-4 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-sm font-medium text-white shadow-md transition hover:scale-[1.02]"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;