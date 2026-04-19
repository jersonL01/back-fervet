type Usuario = {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  estado: string;
};

type UsersTableProps = {
  usuarios: Usuario[];
};

const UsersTable = ({ usuarios }: UsersTableProps) => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-lg font-bold text-transparent">
          Lista de usuarios
        </h3>
        <p className="text-sm text-slate-500">
          Personal autorizado para usar el panel administrativo.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="border-b border-pink-100 text-sm text-slate-500">
              <th className="pb-3 font-medium">Nombre</th>
              <th className="pb-3 font-medium">Correo</th>
              <th className="pb-3 font-medium">Rol</th>
              <th className="pb-3 font-medium">Estado</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {usuarios.map((usuario) => (
              <tr
                key={usuario.id}
                className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 last:border-0"
              >
                <td className="py-4 font-medium text-slate-900">
                  {usuario.nombre}
                </td>
                <td className="py-4 text-slate-600">{usuario.correo}</td>
                <td className="py-4">
                  <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
                    {usuario.rol}
                  </span>
                </td>
                <td className="py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      usuario.estado === "Activo"
                        ? "bg-pink-50 text-pink-600"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {usuario.estado}
                  </span>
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