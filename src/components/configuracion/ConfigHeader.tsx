import { Settings, ShieldCheck } from "lucide-react";

const ConfigHeader = () => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-500">Administración del sistema</p>
          <h1 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
            Configuración
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Administra perfil, accesos, permisos y sesiones del panel.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-white shadow-md">
          <Settings className="h-5 w-5" />
          <span className="text-sm font-medium">Ajustes del sistema</span>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3 text-sm text-purple-700">
        <ShieldCheck className="h-4 w-4" />
        Control de acceso, perfil del administrador y seguridad.
      </div>
    </div>
  );
};

export default ConfigHeader;