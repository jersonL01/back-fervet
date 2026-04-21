import { Activity, FileText, Stethoscope, Pencil, Trash2 } from "lucide-react";
import type { HospitalizadoType } from "./HospitalizadosForm";

type HospitalizadosTableProps = {
  hospitalizados: HospitalizadoType[];
  onDelete: (id: number) => Promise<void> | void;
  onEdit: (h: HospitalizadoType) => void;
  loading?: boolean;
};

const HospitalizadosTable = ({
  hospitalizados,
  onDelete,
  onEdit,
  loading = false,
}: HospitalizadosTableProps) => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
          Listado de internados
        </h3>
        <p className="text-sm text-slate-500">
          Visualiza, actualiza y da de alta a pacientes.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left">
          <thead>
            <tr className="border-b border-pink-100 text-sm text-slate-500">
              <th className="pb-3 pl-2 font-medium">Paciente</th>
              <th className="pb-3 font-medium">Filiación</th>
              <th className="pb-3 font-medium">Módulos de atención</th>
              <th className="pb-3 font-medium">Acciones clínicas</th>
              <th className="pb-3 font-medium">Gestión</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {loading && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-500">
                  Cargando pacientes...
                </td>
              </tr>
            )}

            {!loading &&
              hospitalizados.map((ingreso) => {
                const mascota = ingreso.mascotas;
                if (!mascota) return null;

                return (
                  <tr
                    key={ingreso.id}
                    className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 last:border-0"
                  >
                    <td className="py-4 pl-2">
                      <div className="flex items-center gap-3">
                        {mascota.foto_url ? (
                          <img
                            src={mascota.foto_url}
                            alt={mascota.nombre}
                            className="h-14 w-14 rounded-2xl object-cover border border-pink-100 shadow-sm"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-50 text-xl font-light text-slate-400 border border-pink-100">
                            ?
                          </div>
                        )}
                        <div>
                          <p className="font-bold text-slate-800 uppercase">
                            {mascota.nombre}{" "}
                            {mascota.clientes && <span className="text-purple-600"> {mascota.clientes.apellidos}</span>}
                          </p>
                          <p className="text-xs text-slate-400">ID: {mascota.codigo ?? "N/A"}</p>
                          <div className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${ingreso.estado === 'Hospitalizado' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                            {ingreso.estado}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 align-middle">
                      <div className="text-slate-600 flex flex-col gap-0.5">
                        <span className="font-medium text-slate-800">{mascota.especie === "Gato" ? "Felino" : mascota.especie === "Perro" ? "Canino" : mascota.especie}</span>
                        <span className="text-cyan-600">{mascota.raza || "Mestizo"}</span>
                        <span className="text-xs text-slate-500 bg-slate-100 w-max px-2 py-0.5 rounded-full mt-1 border border-slate-200">{mascota.sexo}</span>
                      </div>
                    </td>

                    <td className="py-4 align-middle max-w-[350px]">
                      <div className="flex flex-wrap gap-x-2 gap-y-1 text-[13px] font-medium text-purple-500">
                        <button className="hover:text-purple-800 hover:underline">Datos</button><span className="text-pink-200">|</span>
                        <button className="hover:text-purple-800 hover:underline">Historial</button><span className="text-pink-200">|</span>
                        <button className="hover:text-purple-800 hover:underline">Consulta</button><span className="text-pink-200">|</span>
                        <button className="hover:text-purple-800 hover:underline">R. Cirugía</button><span className="text-pink-200">|</span>
                        <button className="hover:text-purple-800 hover:underline">Peluqueria</button><span className="text-pink-200">|</span>
                        <button className="hover:text-purple-800 hover:underline">Hotel</button><span className="text-pink-200">|</span>
                        <button className="hover:text-purple-800 hover:underline">S. Espera</button>
                      </div>
                    </td>

                    <td className="py-4 align-middle">
                      <div className="flex flex-col gap-2 w-44">
                        <div className="relative">
                          <select className="w-full appearance-none rounded-xl border border-pink-100 bg-pink-50/50 px-3 py-1.5 text-xs text-slate-700 outline-none transition focus:border-purple-400 hover:bg-pink-50 cursor-pointer">
                            <option>- Lab. clínico -</option>
                            <option>Solicitar exámenes</option>
                            <option>Ver resultados</option>
                          </select>
                          <Activity className="absolute right-2 top-1.5 h-3.5 w-3.5 text-purple-400 pointer-events-none" />
                        </div>
                        
                        <div className="relative">
                          <select className="w-full appearance-none rounded-xl border border-pink-100 bg-pink-50/50 px-3 py-1.5 text-xs text-slate-700 outline-none transition focus:border-purple-400 hover:bg-pink-50 cursor-pointer">
                            <option>- Fichas compl. -</option>
                            <option>Ficha anestésica</option>
                            <option>Ficha fluidoterapia</option>
                          </select>
                          <Stethoscope className="absolute right-2 top-1.5 h-3.5 w-3.5 text-purple-400 pointer-events-none" />
                        </div>

                        <div className="relative">
                          <select className="w-full appearance-none rounded-xl border border-pink-100 bg-pink-50/50 px-3 py-1.5 text-xs text-slate-700 outline-none transition focus:border-purple-400 hover:bg-pink-50 cursor-pointer">
                            <option>- Informes -</option>
                            <option>Informe médico</option>
                            <option>Consentimiento</option>
                          </select>
                          <FileText className="absolute right-2 top-1.5 h-3.5 w-3.5 text-purple-400 pointer-events-none" />
                        </div>
                      </div>
                    </td>

                    <td className="py-4 align-middle">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onEdit(ingreso)}
                          className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onDelete(ingreso.id)}
                          className="rounded-xl bg-pink-50 p-2 text-pink-600 transition hover:bg-pink-100"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

            {!loading && hospitalizados.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-500">
                  No hay pacientes en hospitalización.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HospitalizadosTable;
