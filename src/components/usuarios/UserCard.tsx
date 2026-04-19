import { Mail, ShieldCheck } from "lucide-react";

type Usuario = {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  estado: string;
};

type UserCardProps = {
  usuario: Usuario;
};

const UserCard = ({ usuario }: UserCardProps) => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-5 shadow-sm transition hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 font-bold text-purple-600">
          {usuario.nombre.charAt(0)}
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            usuario.estado === "Activo"
              ? "bg-pink-50 text-pink-600"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          {usuario.estado}
        </span>
      </div>

      <h4 className="mt-4 text-lg font-bold text-slate-900">{usuario.nombre}</h4>

      <div className="mt-3 space-y-2 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-purple-500" />
          <span>{usuario.correo}</span>
        </div>

        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-pink-500" />
          <span>{usuario.rol}</span>
        </div>
      </div>
    </div>
  );
};

export default UserCard;