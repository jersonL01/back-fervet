import {
  Dog,
  LayoutDashboard,
  Settings,
  Users,
  PawPrint,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";
const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Usuarios", icon: Users, path: "/user" },
  { name: "Mascotas", icon: Dog, path: "/mascotas" },
  { name: "Configuración", icon: Settings, path: "/configuracion" },

];

const Sidebar = () => {
  return (
    <aside className="hidden w-72 flex-col justify-between border-r border-purple-200/30 bg-gradient-to-b from-[#2b0f3a] via-[#3b1457] to-[#5b1e78] px-6 py-6 text-white shadow-2xl lg:flex">
      <div>
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
            <PawPrint className="h-6 w-6 text-pink-300" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-wide">VetAdmin</h1>
            <p className="text-sm text-pink-100/80">Panel veterinaria</p>
          </div>
        </div>

        <nav className="space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-all duration-300 ${
                    isActive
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

        <div className="rounded-3xl border mt-10 border-white/10 bg-white/10 p-4 backdrop-blur-md">
        <div className="mb-3 flex items-center gap-2">
          <LogOut className="h-5 w-5 text-pink-300" />
          <p className="text-sm font-medium text-pink-100"> Cerrar Sesión</p>
        </div>
        <button className="mt-4 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-sm font-medium text-white shadow-md transition hover:scale-[1.02]">
          Cerrar sesión
        </button>
      </div>
        
      </div>
          
      
    </aside>
  );
};

export default Sidebar;