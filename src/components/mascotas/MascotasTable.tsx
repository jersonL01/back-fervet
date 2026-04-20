import { Pencil, Trash2 } from "lucide-react";
import type { MascotaType } from "../../page/crud/Mascota";

type MascotasTableProps = {
  mascotas: MascotaType[];
  onDelete: (id: number) => Promise<void> | void;
  onEdit: (mascota: MascotaType) => void;
  loading?: boolean;
};

const MascotasTable = ({
  mascotas,
  onDelete,
  onEdit,
  loading = false,
}: MascotasTableProps) => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
          Listado de mascotas
        </h3>
        <p className="text-sm text-slate-500">
          Visualiza, edita y elimina pacientes registrados.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left">
          <thead>
            <tr className="border-b border-pink-100 text-sm text-slate-500">
              <th className="pb-3 font-medium">Foto</th>
              <th className="pb-3 font-medium">Código</th>
              <th className="pb-3 font-medium">Nombre</th>
              <th className="pb-3 font-medium">Especie</th>
              <th className="pb-3 font-medium">Raza</th>
              <th className="pb-3 font-medium">Sexo</th>
              <th className="pb-3 font-medium">Edad</th>
              <th className="pb-3 font-medium">Descripción</th>
              <th className="pb-3 font-medium">Acciones</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {loading && (
              <tr>
                <td colSpan={9} className="py-8 text-center text-slate-500">
                  Cargando mascotas...
                </td>
              </tr>
            )}

            {!loading &&
              mascotas.map((mascota) => (
                <tr
                  key={mascota.id}
                  className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 last:border-0"
                >
                  <td className="py-4">
                    {mascota.foto_url ? (
                      <img
                        src={mascota.foto_url}
                        alt={mascota.nombre}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-50 text-xs text-slate-500">
                        Sin foto
                      </div>
                    )}
                  </td>

                  <td className="py-4">{mascota.codigo ?? "-"}</td>
                  <td className="py-4 font-medium text-slate-900">{mascota.nombre}</td>
                  <td className="py-4">{mascota.especie}</td>
                  <td className="py-4">{mascota.raza}</td>
                  <td className="py-4">{mascota.sexo}</td>
                  <td className="py-4">{mascota.edad}</td>
                  <td className="max-w-[220px] py-4 text-slate-600">
                    {mascota.descripcion}
                  </td>

                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onEdit(mascota)}
                        className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => onDelete(mascota.id)}
                        className="rounded-xl bg-pink-50 p-2 text-pink-600 transition hover:bg-pink-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

            {!loading && mascotas.length === 0 && (
              <tr>
                <td colSpan={9} className="py-8 text-center text-slate-500">
                  No hay mascotas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MascotasTable;