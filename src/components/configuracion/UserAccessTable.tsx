import { Shield, ShieldCheck, ShieldX } from "lucide-react";

const usuarios = [
  {
    id: 1,
    nombre: "Camila Soto",
    correo: "camila@fervet.cl",
    rol: "Administrador",
    permisos: "Total",
    acceso: true,
  },
  {
    id: 2,
    nombre: "Matías Pérez",
    correo: "matias@fervet.cl",
    rol: "Veterinario",
    permisos: "Clínico",
    acceso: true,
  },
  {
    id: 3,
    nombre: "Fernanda Díaz",
    correo: "fernanda@fervet.cl",
    rol: "Recepción",
    permisos: "Citas y clientes",
    acceso: true,
  },
  {
    id: 4,
    nombre: "Javiera Rojas",
    correo: "javiera@fervet.cl",
    rol: "Asistente",
    permisos: "Limitado",
    acceso: false,
  },
];

const UserAccessTable = () => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
          Gestión de usuarios
        </h3>
        <p className="text-sm text-slate-500">
          Administra roles, permisos y acceso al panel.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left">
          <thead>
            <tr className="border-b border-pink-100 text-sm text-slate-500">
              <th className="pb-3 font-medium">Nombre</th>
              <th className="pb-3 font-medium">Correo</th>
              <th className="pb-3 font-medium">Rol</th>
              <th className="pb-3 font-medium">Permisos</th>
              <th className="pb-3 font-medium">Acceso</th>
              <th className="pb-3 font-medium">Acción</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {usuarios.map((usuario) => (
              <tr
                key={usuario.id}
                className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 last:border-0"
              >
                <td className="py-4 font-medium text-slate-900">{usuario.nombre}</td>
                <td className="py-4 text-slate-600">{usuario.correo}</td>

                <td className="py-4">
                  <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
                    {usuario.rol}
                  </span>
                </td>

                <td className="py-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-pink-50 px-3 py-1 text-xs font-medium text-pink-600">
                    <Shield className="h-3.5 w-3.5" />
                    {usuario.permisos}
                  </span>
                </td>

                <td className="py-4">
                  {usuario.acceso ? (
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Activo
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                      <ShieldX className="h-3.5 w-3.5" />
                      Inactivo
                    </span>
                  )}
                </td>

                <td className="py-4">
                  <button
                    className={`rounded-2xl px-4 py-2 text-xs font-medium text-white shadow-sm ${
                      usuario.acceso
                        ? "bg-slate-500 hover:bg-slate-600"
                        : "bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90"
                    }`}
                  >
                    {usuario.acceso ? "Desactivar" : "Activar"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserAccessTable;