import type { UsuarioType } from "../../page/User";

type UserCardProps = {
  usuario: UsuarioType;
  onChangeRole: (id: string, rolActual: "admin" | "user") => Promise<void>;
};

const UserCard = ({ usuario, onChangeRole }: UserCardProps) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-semibold text-slate-800">{usuario.nombre}</h3>
      <p className="mt-1 text-sm text-slate-500">{usuario.email}</p>

      <div className="mt-4 space-y-1 text-sm text-slate-600">
        <p>
          <span className="font-medium">Rol:</span> {usuario.rol}
        </p>
      </div>

      <button
        onClick={() => onChangeRole(usuario.id, usuario.rol)}
        className="mt-4 w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white"
      >
        Cambiar a {usuario.rol === "admin" ? "user" : "admin"}
      </button>
    </div>
  );
};

export default UserCard;