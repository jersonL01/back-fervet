import { KeyRound, LogOut, MonitorSmartphone, ShieldAlert } from "lucide-react";

const SecurityCard = () => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
          Seguridad y sesiones
        </h3>
        <p className="text-sm text-slate-500">
          Administra accesos, cierres de sesión y seguridad general.
        </p>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 p-4">
          <div className="flex items-start gap-3">
            <KeyRound className="mt-0.5 h-5 w-5 text-purple-600" />
            <div>
              <p className="font-semibold text-slate-900">Cambiar contraseña</p>
              <p className="mt-1 text-sm text-slate-500">
                Actualiza la contraseña del administrador para mayor seguridad.
              </p>
            </div>
          </div>

          <button className="mt-4 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-sm">
            Actualizar contraseña
          </button>
        </div>

        <div className="rounded-2xl border border-pink-100 bg-white p-4">
          <div className="flex items-start gap-3">
            <MonitorSmartphone className="mt-0.5 h-5 w-5 text-pink-500" />
            <div>
              <p className="font-semibold text-slate-900">Sesiones activas</p>
              <p className="mt-1 text-sm text-slate-500">
                Revisa y administra los accesos iniciados en otros dispositivos.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            Último acceso: hoy, 10:42 AM
          </div>
        </div>

        <div className="rounded-2xl border border-rose-100 bg-rose-50 p-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 text-rose-500" />
            <div>
              <p className="font-semibold text-slate-900">Cerrar sesiones</p>
              <p className="mt-1 text-sm text-slate-500">
                Cierra todas las sesiones abiertas excepto la actual.
              </p>
            </div>
          </div>

          <button className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-rose-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-rose-600">
            <LogOut className="h-4 w-4" />
            Cerrar todas las sesiones
          </button>
        </div>
      </div>
    </div>
  );
};

export default SecurityCard;