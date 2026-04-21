import { Users, PlusCircle } from "lucide-react";

const ClientesHeader = () => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-500">Gestión veterinaria</p>
          <h1 className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-3xl font-black text-transparent md:text-5xl">
            Gestión de Clientes
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Administra el registro de clientes, agrega, edita y elimina propietarios.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-white shadow-md">
          <PlusCircle className="h-5 w-5" />
          <span className="text-sm font-medium">Gestión completa</span>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3 text-sm text-purple-700">
        <Users className="h-4 w-4" />
        Registro y control de propietarios.
      </div>
    </div>
  );
};

export default ClientesHeader;
