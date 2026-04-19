import { Camera, Mail, Lock, User } from "lucide-react";

const AdminProfileCard = () => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
          Perfil del administrador
        </h3>
        <p className="text-sm text-slate-500">
          Edita la información principal de la cuenta administradora.
        </p>
      </div>

      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-100 to-purple-100 text-2xl font-bold text-purple-600">
          A
        </div>

        <div>
          <p className="text-base font-semibold text-slate-900">Administrador</p>
          <p className="text-sm text-slate-500">admin@fervet.cl</p>

          <button className="mt-3 flex items-center gap-2 rounded-2xl border border-pink-100 bg-pink-50 px-4 py-2 text-sm font-medium text-purple-600 transition hover:bg-purple-50">
            <Camera className="h-4 w-4" />
            Cambiar foto
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
            <User className="h-4 w-4 text-pink-500" />
            Nombre
          </label>
          <input
            type="text"
            defaultValue="Administrador"
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
            <Mail className="h-4 w-4 text-purple-500" />
            Correo
          </label>
          <input
            type="email"
            defaultValue="admin@fervet.cl"
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
            <Lock className="h-4 w-4 text-pink-500" />
            Contraseña
          </label>
          <input
            type="password"
            placeholder="••••••••••"
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
          />
        </div>
      </div>

      <button className="mt-5 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 font-medium text-white shadow-sm transition hover:scale-[1.01]">
        Guardar cambios
      </button>
    </div>
  );
};

export default AdminProfileCard;