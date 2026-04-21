import { useState } from "react";
import { Package, PlusCircle, AlertCircle, Pencil, Trash2 } from "lucide-react";
import Swal from "sweetalert2";

const Inventario = () => {
  const [codigo, setCodigo] = useState("");
  const [producto, setProducto] = useState("");
  const [categoria, setCategoria] = useState("");
  const [stock, setStock] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!producto) return Swal.fire("Error", "Ingresa un producto", "error");
    Swal.fire("Insumo Registrado", `Has ingresado ${producto} al sistema.`, "success");
    setCodigo(""); setProducto(""); setCategoria(""); setStock("");
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header Estético Clientes */}
      <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500">Gestión veterinaria</p>
            <h1 className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-3xl font-black text-transparent md:text-5xl">
              Gestión de Inventario
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Administra los insumos clínicos, medicamentos y control de stock.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-white shadow-md">
            <PlusCircle className="h-5 w-5" />
            <span className="text-sm font-medium">Gestión completa</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3 text-sm text-purple-700">
          <Package className="h-4 w-4" />
          Registro y control de bodega médica.
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        
        {/* Formulario */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm h-max">
          <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
            Nuevo insumo
          </h3>
          <p className="mt-1 text-sm text-slate-500">Añade o repón inventario.</p>
          
          <form onSubmit={handleSave} className="mt-5 space-y-4">
            <input 
              required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700 font-mono"
              placeholder="Código/SKU *" value={codigo} onChange={(e) => setCodigo(e.target.value)} 
            />
            <input 
              required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
              placeholder="Nombre del insumo *" value={producto} onChange={(e) => setProducto(e.target.value)} 
            />
            <select 
              required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
              value={categoria} onChange={(e) => setCategoria(e.target.value)}
            >
              <option value="">- Selecciona categoría -</option>
              <option value="Biológico clínico">Biológico clínico</option>
              <option value="Medicamento">Medicamento</option>
              <option value="Insumo médico">Insumo médico</option>
              <option value="Farmacia">Farmacia / Venta</option>
              <option value="Alimento">Alimento</option>
            </select>
            <input 
              type="number" required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
              placeholder="Cantidad / Stock *" value={stock} onChange={(e) => setStock(e.target.value)} 
            />
            <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 font-medium text-white shadow-sm transition hover:scale-[1.02]">
              Guardar en Bodega
            </button>
          </form>
        </div>

        {/* Tabla */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm overflow-hidden flex flex-col h-full">
          <div className="mb-5">
            <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
              Nómina de Stock
            </h3>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="border-b border-pink-100 text-sm text-slate-500">
                  <th className="pb-3 pl-2 font-medium">Insumo</th>
                  <th className="pb-3 font-medium">Categoría</th>
                  <th className="pb-3 font-medium">Stock</th>
                  <th className="pb-3 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50">
                   <td className="py-4 pl-2">
                     <p className="font-bold text-slate-800">Vacuna Óctuple Canina</p>
                     <p className="text-xs font-mono text-slate-400">V-8F32</p>
                   </td>
                   <td className="py-4">Biológico clínico</td>
                   <td className="py-4">
                     <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded-full text-xs font-bold">12 u. (ÓPTIMO)</span>
                   </td>
                   <td className="py-4">
                      <div className="flex items-center gap-2">
                        <button className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"><Pencil className="h-4 w-4" /></button>
                        <button className="rounded-xl bg-pink-50 p-2 text-pink-600 transition hover:bg-pink-100"><Trash2 className="h-4 w-4" /></button>
                      </div>
                   </td>
                 </tr>
                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50">
                   <td className="py-4 pl-2">
                     <p className="font-bold text-slate-800">Meloxicam Inyectable 2%</p>
                     <p className="text-xs font-mono text-slate-400">A-M021</p>
                   </td>
                   <td className="py-4">Medicamento clínico</td>
                   <td className="py-4">
                     <span className="flex w-max items-center gap-1 bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-bold">
                       <AlertCircle className="w-3 h-3"/> 2 u. (BAJO)
                     </span>
                   </td>
                   <td className="py-4">
                      <div className="flex items-center gap-2">
                        <button className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"><Pencil className="h-4 w-4" /></button>
                        <button className="rounded-xl bg-pink-50 p-2 text-pink-600 transition hover:bg-pink-100"><Trash2 className="h-4 w-4" /></button>
                      </div>
                   </td>
                 </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};
export default Inventario;
