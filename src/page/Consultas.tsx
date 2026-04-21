import { useState } from "react";
import { Stethoscope, Download, Pencil, Trash2, PlusCircle } from "lucide-react";
import Swal from "sweetalert2";

const Consultas = () => {
  const [paciente, setPaciente] = useState("");
  const [anamnesis, setAnamnesis] = useState("");
  const [diagnostico, setDiagnostico] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paciente) return Swal.fire("Error", "Selecciona un paciente", "error");
    Swal.fire("Consulta Guardada", `Se registró la atención clínica.`, "success");
    setPaciente(""); setAnamnesis(""); setDiagnostico("");
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header Estético Clientes */}
      <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500">Gestión veterinaria</p>
            <h1 className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-3xl font-black text-transparent md:text-5xl">
              Gestión de Consultas
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Administra las atenciones, fíchas médicas e historiales de los pacientes.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-white shadow-md">
            <PlusCircle className="h-5 w-5" />
            <span className="text-sm font-medium">Gestión completa</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3 text-sm text-purple-700">
          <Stethoscope className="h-4 w-4" />
          Registro y control del historial clínico.
        </div>
      </div>

      {/* Grilla 380px / 1fr (Igual a Clientes) */}
      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        
        {/* Formulario (Igual a Form Clientes) */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm h-max">
          <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
            Ingresar atención
          </h3>
          <p className="mt-1 text-sm text-slate-500">Añade ficha clínica a un paciente.</p>
          
          <form onSubmit={handleSave} className="mt-5 space-y-4">
            <input 
              required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
              placeholder="Nombre del paciente *" value={paciente} onChange={(e) => setPaciente(e.target.value)} 
            />
            <textarea 
              required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700 min-h-[100px]"
              placeholder="Anamnesis / Motivo de consulta *" value={anamnesis} onChange={(e) => setAnamnesis(e.target.value)} 
            />
            <textarea 
              className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700 min-h-[100px]"
              placeholder="Diagnóstico médico" value={diagnostico} onChange={(e) => setDiagnostico(e.target.value)} 
            />
            <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 py-3 font-medium text-white shadow-sm transition hover:scale-[1.02]">
              Guardar Consulta
            </button>
          </form>
        </div>

        {/* Tabla (Igual a Table Clientes) */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm overflow-hidden flex flex-col h-full">
          <div className="mb-5">
            <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
              Historial de Atenciones
            </h3>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="border-b border-pink-100 text-sm text-slate-500">
                  <th className="pb-3 pl-2 font-medium">Fecha</th>
                  <th className="pb-3 font-medium">Paciente</th>
                  <th className="pb-3 font-medium">Motivo</th>
                  <th className="pb-3 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50">
                    <td className="py-4 pl-2 text-slate-800">20/04/2026</td>
                    <td className="py-4 font-bold text-purple-700">Oliver</td>
                    <td className="py-4 text-slate-600 max-w-[200px] truncate">Refuerzo vacunación</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <button className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"><Download className="h-4 w-4" /></button>
                        <button className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"><Pencil className="h-4 w-4" /></button>
                        <button className="rounded-xl bg-pink-50 p-2 text-pink-600 transition hover:bg-pink-100"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                 </tr>
                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50">
                    <td className="py-4 pl-2 text-slate-800">19/04/2026</td>
                    <td className="py-4 font-bold text-purple-700">Niño</td>
                    <td className="py-4 text-slate-600 max-w-[200px] truncate">Revisión de suturas post-hospitalización</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <button className="rounded-xl bg-purple-50 p-2 text-purple-600 transition hover:bg-purple-100"><Download className="h-4 w-4" /></button>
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

export default Consultas;
