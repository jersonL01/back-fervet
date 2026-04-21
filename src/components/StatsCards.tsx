import { Dog, Cat, PawPrint, Users, CalendarClock, Activity } from "lucide-react";

type StatsCardsProps = {
  totalMascotas: number;
  totalPerros: number;
  totalGatos: number;
  totalClientes: number;
  totalReservas: number;
  totalHospitalizados: number;
};

const StatsCards = ({
  totalMascotas,
  totalPerros,
  totalGatos,
  totalClientes,
  totalReservas,
  totalHospitalizados,
}: StatsCardsProps) => {
  const stats = [
    { title: "Pacientes registrados", value: totalMascotas, icon: PawPrint, color: "from-pink-100 to-purple-100", iconColor: "text-purple-600" },
    { title: "Propietarios", value: totalClientes, icon: Users, color: "from-cyan-100 to-blue-100", iconColor: "text-cyan-600" },
    { title: "Citas en agenda", value: totalReservas, icon: CalendarClock, color: "from-green-100 to-emerald-100", iconColor: "text-emerald-600" },
    { title: "Hospitalizados", value: totalHospitalizados, icon: Activity, color: "from-orange-100 to-amber-100", iconColor: "text-orange-600" },
    { title: "Perros", value: totalPerros, icon: Dog, color: "from-slate-100 to-slate-200", iconColor: "text-slate-600" },
    { title: "Gatos", value: totalGatos, icon: Cat, color: "from-slate-100 to-slate-200", iconColor: "text-slate-600" },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-3xl border border-pink-50 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className={`rounded-2xl bg-gradient-to-br ${stat.color} p-3`}>
                <Icon className={`h-6 w-6 ${stat.iconColor}`} />
              </div>
            </div>

            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.title}</p>
            <h3 className="mt-2 text-3xl font-bold text-slate-800">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </section>
  );
};

export default StatsCards;

