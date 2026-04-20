import { Shield, UserCheck, Users } from "lucide-react";
import type { UsuarioType } from "../../page/User";

type UsersStatsProps = {
  usuarios: UsuarioType[];
};

const UsersStats = ({ usuarios }: UsersStatsProps) => {
  const totalUsuarios = usuarios.length;
  const totalAdmins = usuarios.filter((u) => u.rol === "admin").length;
  const totalUsers = usuarios.filter((u) => u.rol === "user").length;

  const stats = [
    {
      title: "Usuarios registrados",
      value: totalUsuarios,
      icon: Users,
    },
    {
      title: "Administradores",
      value: totalAdmins,
      icon: Shield,
    },
    {
      title: "Usuarios",
      value: totalUsers,
      icon: UserCheck,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-2xl bg-pink-50 p-3">
                <Icon className="h-5 w-5 text-fuchsia-500" />
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-500">{stat.title}</p>
            <p className="mt-2 text-4xl font-bold text-fuchsia-500">
              {stat.value}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default UsersStats;