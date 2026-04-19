import { ShieldCheck, UserPlus } from "lucide-react";

const UsersHeader = () => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-500">Gestión de accesos</p>
          <h1 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
            Usuarios con acceso al panel
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Aquí se muestran únicamente los usuarios que tienen permisos para
            ingresar al sistema.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-3 text-sm font-medium text-white shadow-md transition hover:scale-105">
          <UserPlus className="h-4 w-4" />
          Nuevo usuario
        </button>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3 text-sm text-purple-700">
        <ShieldCheck className="h-4 w-4" />
        Acceso controlado por roles y permisos internos.
      </div>
    </div>
  );
};

export default UsersHeader;