const appointments = [
  ["09:00", "Luna", "Camila Soto", "Vacunación", "Confirmada"],
  ["10:30", "Rocky", "Matías Pérez", "Control", "Pendiente"],
  ["12:00", "Milo", "Fernanda Díaz", "Desparasitación", "Confirmada"],
  ["15:15", "Nina", "Javiera Rojas", "Examen", "Cancelada"],
];

const AppointmentsTable = () => {
  return (
   <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
  <div className="mb-5 flex items-center justify-between">
    <div>
      <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-lg font-bold text-transparent">
        Próximas citas
      </h3>
      <p className="text-sm text-slate-500">
        Resumen de atenciones programadas
      </p>
    </div>

    <button className="rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:scale-105">
      Nueva cita
    </button>
  </div>

  <div className="overflow-x-auto">
    <table className="w-full min-w-[600px] text-left">
      <thead>
        <tr className="border-b border-pink-100 text-sm text-slate-500">
          <th className="pb-3 font-medium">Hora</th>
          <th className="pb-3 font-medium">Mascota</th>
          <th className="pb-3 font-medium">Dueño</th>
          <th className="pb-3 font-medium">Motivo</th>
          <th className="pb-3 font-medium">Estado</th>
        </tr>
      </thead>

      <tbody className="text-sm">
        {appointments.map((row, index) => (
          <tr
            key={index}
            className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 last:border-0"
          >
            <td className="py-4 font-medium text-slate-900">{row[0]}</td>
            <td className="py-4">{row[1]}</td>
            <td className="py-4">{row[2]}</td>
            <td className="py-4">{row[3]}</td>
            <td className="py-4">
              <span className="rounded-full bg-gradient-to-r from-pink-100 to-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                {row[4]}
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

export default AppointmentsTable;