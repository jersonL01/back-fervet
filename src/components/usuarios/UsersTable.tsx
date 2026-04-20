import type { UsuarioType } from "../../page/User";

type UsersTableProps = {
  usuarios: UsuarioType[];
  loading: boolean;
  onChangeRole: (id: string, rolActual: "admin" | "user") => Promise<void>;
};

const UsersTable = ({ usuarios, loading, onChangeRole }: UsersTableProps) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Cargando usuarios...</p>
      </div>
    );
  }

  if (usuarios.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">No hay usuarios registrados.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-slate-50">
            <tr className="text-left text-sm text-slate-500">
              <th className="px-6 py-4 font-medium">Nombre</th>
              <th className="px-6 py-4 font-medium">Email</th>
              <th className="px-6 py-4 font-medium">Rol</th>
              <th className="px-6 py-4 font-medium">Acción</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id} className="border-t border-slate-100 text-sm">
                <td className="px-6 py-4 font-medium text-slate-700">
                  {usuario.nombre}
                </td>
                <td className="px-6 py-4 text-slate-600">{usuario.email}</td>
                <td className="px-6 py-4 text-slate-600">{usuario.rol}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onChangeRole(usuario.id, usuario.rol)}
                    className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-medium text-white"
                  >
                    Cambiar a {usuario.rol === "admin" ? "user" : "admin"}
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

export default UsersTable;