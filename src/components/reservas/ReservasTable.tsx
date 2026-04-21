import { useState } from "react";
import { Pencil, Trash2, CalendarClock, Search } from "lucide-react";
import type { ReservaType } from "../../page/crud/Reserva";

type ReservasTableProps = {
  reservas: ReservaType[];
  onDelete: (id: number) => Promise<void> | void;
  onEdit: (reserva: ReservaType) => void;
  loading?: boolean;
};

const ReservasTable = ({
  reservas,
  onDelete,
  onEdit,
  loading = false,
}: ReservasTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredReservas = reservas.filter((reserva) => {
    const searchLower = searchTerm.toLowerCase();
    const ownerName = reserva.clientes
      ? `${reserva.clientes.nombres} ${reserva.clientes.apellidos}`.toLowerCase()
      : "";
    return (
      reserva.fecha.includes(searchLower) ||
      (reserva.motivo && reserva.motivo.toLowerCase().includes(searchLower)) ||
      (reserva.estado && reserva.estado.toLowerCase().includes(searchLower)) ||
      ownerName.includes(searchLower)
    );
  });

  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
            Listado de reservas
          </h3>
          <p className="text-sm text-slate-500">
            Visualiza, edita y elimina citas agendadas.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar reserva..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/30 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-purple-400"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left">
          <thead>
            <tr className="border-b border-pink-100 text-sm text-slate-500">
              <th className="pb-3 font-medium"></th>
              <th className="pb-3 font-medium">Fecha</th>
              <th className="pb-3 font-medium">Hora</th>
              <th className="pb-3 font-medium">Cliente</th>
              <th className="pb-3 font-medium">Motivo</th>
              <th className="pb-3 font-medium">Estado</th>
              <th className="pb-3 font-medium">Acciones</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {loading && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-500">
                  Cargando reservas...
                </td>
              </tr>
            )}

            {!loading &&
              filteredReservas.map((reserva) => (
                <tr
                  key={reserva.id}
                  className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 last:border-0"
                >
                  <td className="py-4 pl-2">
                    <CalendarClock className="h-6 w-6 text-pink-300" />
                  </td>
                  <td className="py-4 font-medium text-slate-900">{reserva.fecha}</td>
                  <td className="py-4 text-slate-600">{reserva.hora}</td>
                  <td className="py-4 text-purple-700 font-medium">
                    {reserva.clientes
                      ? `${reserva.clientes.nombres} ${reserva.clientes.apellidos}`
                      : <span className="text-slate-400">Sin asignar</span>}
                  </td>
                  <td className="max-w-[200px] py-4 text-slate-600 truncate" title={reserva.motivo}>
                    {reserva.motivo}
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium 
                      ${
                        reserva.estado === "Completada"
                          ? "bg-green-100 text-green-800"
                          : reserva.estado === "Pendiente"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {reserva.estado}
                    </span>
                  </td>

                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onEdit(reserva)}
                        className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"
                        title="Editar"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => onDelete(reserva.id)}
                        className="rounded-xl bg-pink-50 p-2 text-pink-600 transition hover:bg-pink-100"
                        title="Eliminar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

            {!loading && filteredReservas.length === 0 && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-500">
                  No hay reservas en la agenda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReservasTable;
