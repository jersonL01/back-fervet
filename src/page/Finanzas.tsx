import { useState } from "react";
import { Wallet, DollarSign, ArrowUpRight, ArrowDownRight, Trash2, PlusCircle } from "lucide-react";
import Swal from "sweetalert2";

const Finanzas = () => {
  const [monto, setMonto] = useState("");
  const [concepto, setConcepto] = useState("");

  const handleCobro = (e: React.FormEvent) => {
    e.preventDefault();
    if (!monto) return Swal.fire("Error", "Ingresa un monto", "error");
    Swal.fire("Pago Registrado", `Has ingresado $${monto} a caja.`, "success");
    setMonto(""); setConcepto("");
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header Estético Clientes */}
      <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500">Gestión veterinaria</p>
            <h1 className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-3xl font-black text-transparent md:text-5xl">
              Gestión de Finanzas
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Administra los ingresos, egresos y facturación de caja.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-white shadow-md">
            <PlusCircle className="h-5 w-5" />
            <span className="text-sm font-medium">Gestión completa</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3 text-sm text-purple-700">
          <Wallet className="h-4 w-4" />
          Registro y control de movimientos contables.
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
         <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
               <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600"><DollarSign className="w-5 h-5"/></div>
            </div>
            <p className="text-sm font-medium text-slate-500 uppercase">Ingresos de Hoy</p>
            <p className="text-3xl font-bold text-slate-800">$185.000</p>
         </div>
         <div className="rounded-3xl border border-red-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
               <div className="p-2 bg-red-100 rounded-xl text-red-600"><ArrowDownRight className="w-5 h-5"/></div>
            </div>
            <p className="text-sm font-medium text-slate-500 uppercase">Gastos Médicos</p>
            <p className="text-3xl font-bold text-slate-800">$45.000</p>
         </div>
         <div className="rounded-3xl border border-amber-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
               <div className="p-2 bg-amber-100 rounded-xl text-amber-600"><ArrowUpRight className="w-5 h-5"/></div>
            </div>
            <p className="text-sm font-medium text-slate-500 uppercase">Cuentas por cobrar</p>
            <p className="text-3xl font-bold text-slate-800">$60.000</p>
         </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        
        {/* Formulario */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm h-max">
          <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
            Registrar Movimiento
          </h3>
          <p className="mt-1 text-sm text-slate-500">Anota un ingreso o gasto manual.</p>
          
          <form onSubmit={handleCobro} className="mt-5 space-y-4">
            <input 
              type="number" required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
              placeholder="Monto (Ej: 25000) *" value={monto} onChange={(e) => setMonto(e.target.value)} 
            />
            <input 
              required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
              placeholder="Concepto (Ej: Cobro consulta) *" value={concepto} onChange={(e) => setConcepto(e.target.value)} 
            />
            <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 py-3 font-medium text-white shadow-sm transition hover:scale-[1.02]">
              Ingresar a Caja
            </button>
          </form>
        </div>

        {/* Tabla */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm overflow-hidden flex flex-col h-full">
          <div className="mb-5">
            <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
              Libro Mayor de Caja
            </h3>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="border-b border-pink-100 text-sm text-slate-500">
                  <th className="pb-3 pl-2 font-medium">Fecha</th>
                  <th className="pb-3 font-medium">Concepto</th>
                  <th className="pb-3 font-medium">Tipo</th>
                  <th className="pb-3 font-medium">Monto</th>
                  <th className="pb-3 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50">
                    <td className="py-4 pl-2 text-slate-800">15:30 HRS</td>
                    <td className="py-4">Consulta general - Oliver</td>
                    <td className="py-4"><span className="bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full text-xs font-bold">INGRESO</span></td>
                    <td className="py-4 font-bold text-slate-800">$20.000</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <button className="rounded-xl bg-pink-50 p-2 text-pink-600 transition hover:bg-pink-100"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                 </tr>
                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50">
                    <td className="py-4 pl-2 text-slate-800">12:15 HRS</td>
                    <td className="py-4">Insumos de limpieza</td>
                    <td className="py-4"><span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-bold">EGRESO</span></td>
                    <td className="py-4 font-bold text-slate-800">-$15.000</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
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
export default Finanzas;
