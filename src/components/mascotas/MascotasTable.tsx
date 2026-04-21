import { useState, useRef, useEffect } from "react";
import { Pencil, Trash2, Search, Filter, Check } from "lucide-react";
import type { MascotaType } from "../../page/crud/Mascota";
import MascotaDetailModal from "./MascotaDetailModal";

type MascotasTableProps = {
  mascotas: MascotaType[];
  onDelete: (id: number) => Promise<void> | void;
  onEdit: (mascota: MascotaType) => void;
  loading?: boolean;
};

const MascotasTable = ({
  mascotas,
  onDelete,
  onEdit,
  loading = false,
}: MascotasTableProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedModalMascota, setSelectedModalMascota] = useState<MascotaType | null>(null);

  const [openFilter, setOpenFilter] = useState<keyof MascotaType | null>(null);
  const [popoverSearch, setPopoverSearch] = useState("");
  const [columnFilters, setColumnFilters] = useState<Partial<Record<keyof MascotaType, string>>>({});
  
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setOpenFilter(null);
        setPopoverSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectFilter = (column: keyof MascotaType, value: string) => {
    setColumnFilters(prev => ({ ...prev, [column]: value }));
    setOpenFilter(null);
    setPopoverSearch("");
  };

  const getFilteredUniqueValues = (column: keyof MascotaType) => {
    const values = mascotas.map(m => m[column]).filter(v => v !== null && v !== undefined && v !== "");
    const unique = Array.from(new Set(values));
    return unique.filter(val => String(val).toLowerCase().includes(popoverSearch.toLowerCase()));
  };

  const filteredMascotas = mascotas.filter((mascota) => {
    // 1. Global Search
    const searchLower = searchTerm.toLowerCase();
    const ownerName = mascota.clientes ? `${mascota.clientes.nombres} ${mascota.clientes.apellidos}`.toLowerCase() : "";
    
    const globalMatch = 
      !searchLower ||
      (mascota.nombre && mascota.nombre.toLowerCase().includes(searchLower)) ||
      (mascota.codigo && String(mascota.codigo).includes(searchLower)) ||
      (mascota.especie && mascota.especie.toLowerCase().includes(searchLower)) ||
      (mascota.raza && mascota.raza.toLowerCase().includes(searchLower)) ||
      ownerName.includes(searchLower);

    // 2. Column Filters
    const columnMatch = (Object.keys(columnFilters) as Array<keyof MascotaType>).every(key => {
      if (!columnFilters[key]) return true;
      return String(mascota[key]) === String(columnFilters[key]);
    });

    return globalMatch && columnMatch;
  });

  const renderColumnHeader = (label: string, columnKey: keyof MascotaType) => {
    const isActive = !!columnFilters[columnKey];
    const uniqueValues = getFilteredUniqueValues(columnKey);
    
    return (
      <th className="pb-3 font-medium relative select-none">
        <div 
          className={`flex items-center gap-1.5 cursor-pointer transition w-max ${isActive ? 'text-purple-600 font-bold bg-purple-50 px-3 py-1.5 rounded-xl' : 'hover:bg-slate-50 px-3 py-1.5 rounded-xl'}`}
          onClick={() => {
            if (openFilter === columnKey) {
              setOpenFilter(null);
              setPopoverSearch("");
            } else {
              setOpenFilter(columnKey);
              setPopoverSearch("");
            }
          }}
        >
          {label}
          <Filter className={`w-3.5 h-3.5 transition-all ${isActive ? 'opacity-100 text-purple-600 fill-purple-100' : 'opacity-40'}`} />
        </div>
        
        {openFilter === columnKey && (
          <div ref={filterRef} className="absolute top-12 left-0 z-50 w-60 rounded-2xl border border-purple-100/50 bg-white/95 backdrop-blur-md shadow-2xl shadow-purple-500/10 overflow-hidden text-slate-700 font-normal origin-top-left transition-all animate-in fade-in zoom-in-95 duration-200">
            
            <div className="p-3 border-b border-purple-50 bg-gradient-to-r from-purple-50/50 to-pink-50/50">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-purple-400" />
                <input 
                  type="text" 
                  autoFocus
                  placeholder={`Buscar en ${label}...`}
                  value={popoverSearch}
                  onChange={(e) => setPopoverSearch(e.target.value)}
                  className="w-full bg-white rounded-xl border border-purple-100 py-1.5 pl-9 pr-3 text-xs outline-none focus:border-purple-300 focus:ring-2 focus:ring-purple-100 transition-all font-medium text-purple-800 placeholder-purple-300"
                />
              </div>
            </div>

            <div className="max-h-56 overflow-y-auto overscroll-contain">
              <div 
                className={`px-4 py-2.5 text-sm cursor-pointer transition-colors flex items-center justify-between ${!columnFilters[columnKey] ? 'bg-purple-50 text-purple-700 font-bold' : 'hover:bg-slate-50 text-slate-600'}`}
                onClick={() => handleSelectFilter(columnKey, "")}
              >
                (Mostrar Todos)
                {!columnFilters[columnKey] && <Check className="w-4 h-4 text-purple-500" />}
              </div>
              
              {uniqueValues.length === 0 ? (
                <div className="px-4 py-4 text-xs text-center text-slate-400 italic">No hay resultados</div>
              ) : (
                uniqueValues.map((val, idx) => (
                  <div 
                    key={idx}
                    className={`px-4 py-2.5 text-sm cursor-pointer transition-colors border-t border-slate-50 flex items-center justify-between group ${columnFilters[columnKey] === String(val) ? 'bg-purple-50 text-purple-700 font-bold' : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900'}`}
                    onClick={() => handleSelectFilter(columnKey, String(val))}
                  >
                    <span className="truncate pr-2">{String(val)}</span>
                    {columnFilters[columnKey] === String(val) && <Check className="w-4 h-4 text-purple-500" />}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </th>
    );
  };

  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent flex items-center gap-2">
            Listado de Mascotas
          </h3>
          <p className="text-sm text-slate-500">
            Filtra en lista haciendo clic en el título de cada columna.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Búsqueda global..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/30 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-purple-400"
          />
        </div>
      </div>

      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full min-w-[1080px] text-left">
          <thead>
            <tr className="border-b border-pink-100 text-sm text-slate-500">
              <th className="pb-3 font-medium pt-1.5 px-3">Foto</th>
              {renderColumnHeader("Código", "codigo")}
              {renderColumnHeader("Nombre", "nombre")}
              <th className="pb-3 font-medium px-3 pt-1.5">Propietario</th>
              {renderColumnHeader("Especie", "especie")}
              {renderColumnHeader("Raza", "raza")}
              {renderColumnHeader("Sexo", "sexo")}
              {renderColumnHeader("Edad", "edad")}
              <th className="pb-3 font-medium px-3 pt-1.5">Descripción</th>
              <th className="pb-3 font-medium px-3 pt-1.5">Acciones</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {loading && (
              <tr>
                <td colSpan={10} className="py-8 text-center text-slate-500">
                  Cargando mascotas...
                </td>
              </tr>
            )}

            {!loading &&
              filteredMascotas.map((mascota) => (
                <tr
                  key={mascota.id}
                  className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 last:border-0"
                >
                  <td className="py-2.5 px-3">
                    {mascota.foto_url ? (
                      <img
                        src={mascota.foto_url}
                        alt={mascota.nombre}
                        className="h-10 w-10 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-[10px] text-slate-500 text-center leading-tight">
                        Sin foto
                      </div>
                    )}
                  </td>

                  <td className="py-2.5 px-3 font-mono text-xs text-slate-600">{mascota.codigo ?? "-"}</td>
                  <td className="py-2.5 px-3">
                    <button 
                      onClick={() => setSelectedModalMascota(mascota)}
                      className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-500 hover:to-purple-500 hover:underline cursor-pointer"
                    >
                      {mascota.nombre}
                    </button>
                  </td>
                  <td className="py-2.5 px-3 text-purple-700 font-medium">
                    {mascota.clientes 
                      ? `${mascota.clientes.nombres} ${mascota.clientes.apellidos}` 
                      : <span className="text-slate-400">Sin propietario</span>}
                  </td>
                  <td className="py-2.5 px-3 text-xs">{mascota.especie}</td>
                  <td className="py-2.5 px-3 text-xs">{mascota.raza}</td>
                  <td className="py-2.5 px-3 text-xs">{mascota.sexo}</td>
                  <td className="py-2.5 px-3 text-xs">{mascota.edad}</td>
                  <td className="max-w-[200px] py-2.5 px-3 text-slate-600 text-xs truncate" title={mascota.descripcion}>
                    {mascota.descripcion || "-"}
                  </td>

                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onEdit(mascota)}
                        className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"
                        title="Editar"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => onDelete(mascota.id)}
                        className="rounded-xl bg-pink-50 p-2 text-pink-600 transition hover:bg-pink-100"
                        title="Eliminar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

            {!loading && filteredMascotas.length === 0 && (
              <tr>
                <td colSpan={10} className="py-8 text-center text-slate-500">
                  No se encontraron resultados para los filtros aplicados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <MascotaDetailModal 
        mascota={selectedModalMascota} 
        isOpen={!!selectedModalMascota} 
        onClose={() => setSelectedModalMascota(null)} 
      />
    </div>
  );
};

export default MascotasTable;