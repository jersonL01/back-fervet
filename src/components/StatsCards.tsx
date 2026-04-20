import { Dog, Cat, PawPrint } from "lucide-react";

type StatsCardsProps = {
  totalMascotas: number;
  totalPerros: number;
  totalGatos: number;
};

const StatsCards = ({
  totalMascotas,
  totalPerros,
  totalGatos,
}: StatsCardsProps) => {
  const stats = [
    { title: "Mascotas registradas", value: totalMascotas, icon: PawPrint },
    { title: "Perros", value: totalPerros, icon: Dog },
    { title: "Gatos", value: totalGatos, icon: Cat },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
            </div>

            <p className="text-sm text-slate-500">{stat.title}</p>
            <h3 className="mt-2 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </section>
  );
};

export default StatsCards;

