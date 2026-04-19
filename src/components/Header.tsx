import { Bell, Search } from "lucide-react";

const Header = () => {
  return (
    <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-pink-100 bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
  <div>
    <p className="text-sm text-slate-500">Bienvenido de vuelta</p>
    <h2 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-2xl font-bold text-transparent">
      Panel administrativo
    </h2>
  </div>

  <div className="flex items-center gap-3">
    <div className="flex items-center gap-2 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3 text-slate-500">
      <Search className="h-4 w-4 text-purple-500" />
      <span className="text-sm">Buscar...</span>
    </div>

    <button className="rounded-2xl border border-pink-100 bg-white p-3 shadow-sm transition hover:bg-pink-50">
      <Bell className="h-5 w-5 text-purple-500" />
    </button>

    <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-white shadow-md">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-semibold text-purple-600">
        V
      </div>
      <div>
        <p className="text-sm font-semibold">Administrador</p>
        <p className="text-xs text-pink-100">Veterinaria</p>
      </div>
    </div>
  </div>
</header>
  );
};

export default Header;