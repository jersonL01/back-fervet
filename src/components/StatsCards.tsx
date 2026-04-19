import { CalendarDays, Package, PawPrint, Stethoscope } from "lucide-react";

const stats = [
  { title: "Mascotas registradas", value: "248", icon: PawPrint },
  { title: "Citas de hoy", value: "18", icon: CalendarDays },
  { title: "Pacientes en control", value: "07", icon: Stethoscope },
  { title: "Stock bajo", value: "05", icon: Package },
];

const StatsCards = () => {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
  {stats.map((stat) => {
    const Icon = stat.icon;
    return (
      <div
        key={stat.title}
        className="rounded-3xl border border-pink-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 p-3">
            <Icon className="h-6 w-6 text-purple-600" />
          </div>
          <span className="rounded-full bg-pink-50 px-2 py-1 text-xs font-medium text-pink-600">
            +8.2%
          </span>
        </div>

        <p className="text-sm text-slate-500">{stat.title}</p>
        <h3 className="mt-2 text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
          {stat.value}
        </h3>
      </div>
    );
  })}
</section>
  );
};

export default StatsCards;