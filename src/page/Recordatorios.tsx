import { useState } from "react";
import { BellRing, CheckCircle, Smartphone, Clock, PlusCircle } from "lucide-react";
import Swal from "sweetalert2";

const Recordatorios = () => {
  const [paciente, setPaciente] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleNotify = (nombreDueño: string, nombrePerro: string) => {
    Swal.fire({
      title: "Notificación enviada",
      text: `Se ha enviado un mensaje de WhatsApp a ${nombreDueño} recordando a ${nombrePerro}.`,
      icon: "success",
      confirmButtonColor: "#c084fc"
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paciente) return Swal.fire("Error", "Selecciona un paciente", "error");
    Swal.fire("Recordatorio Programado", `Aviso en cola para ${paciente}.`, "success");
    setPaciente(""); setMensaje("");
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Header Estético Clientes */}
      <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500">Gestión veterinaria</p>
            <h1 className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-3xl font-black text-transparent md:text-5xl">
              Gestión de Recordatorios
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Administra alarmas, notificaciones y envíos a WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 text-white shadow-md">
            <PlusCircle className="h-5 w-5" />
            <span className="text-sm font-medium">Gestión completa</span>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3 text-sm text-purple-700">
          <BellRing className="h-4 w-4" />
          Registro y control de calendario de alertas.
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        
        {/* Formulario */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm h-max">
          <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
            Programar Aviso
          </h3>
          <p className="mt-1 text-sm text-slate-500">Configurar alerta manual.</p>
          
          <form onSubmit={handleSave} className="mt-5 space-y-4">
            <input 
              required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
              placeholder="Nombre de la mascota *" value={paciente} onChange={(e) => setPaciente(e.target.value)} 
            />
            <textarea 
              required className="w-full text-sm rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700 min-h-[100px]"
              placeholder="Cuerpo del mensaje *" value={mensaje} onChange={(e) => setMensaje(e.target.value)} 
            />
            <button type="submit" className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 py-3 font-medium text-white shadow-sm transition hover:scale-[1.02]">
              Programar
            </button>
          </form>
        </div>

        {/* Tabla */}
        <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm overflow-hidden flex flex-col h-full">
          <div className="mb-5">
            <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-500"/> Alertas Programadas (7 días)
            </h3>
          </div>
          
          <div className="overflow-x-auto flex-1">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="border-b border-pink-100 text-sm text-slate-500">
                  <th className="pb-3 pl-2 font-medium">Urgencia</th>
                  <th className="pb-3 font-medium">Paciente a Notificar</th>
                  <th className="pb-3 font-medium">Motivo</th>
                  <th className="pb-3 font-medium">Acción (Chat)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50">
                    <td className="py-4 pl-2">
                      <div className="bg-red-100 text-red-600 w-max px-3 py-1 rounded-full font-bold text-xs">VENCE MAÑANA</div>
                    </td>
                    <td className="py-4 text-slate-800">
                      <p className="font-bold">Oliver</p>
                      <p className="text-xs text-slate-500">Dueño: Andrew</p>
                    </td>
                    <td className="py-4 text-slate-600 max-w-[200px] truncate">Refuerzo Antirrábica</td>
                    <td className="py-4">
                      <button onClick={() => handleNotify("Andrew", "Oliver")} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 font-bold text-white transition hover:scale-[1.02]">
                        <Smartphone className="w-4 h-4"/> Enviar
                      </button>
                    </td>
                 </tr>

                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50">
                    <td className="py-4 pl-2">
                      <div className="bg-amber-100 text-amber-600 w-max px-3 py-1 rounded-full font-bold text-xs">EN 5 DÍAS</div>
                    </td>
                    <td className="py-4 text-slate-800">
                      <p className="font-bold">Niño</p>
                      <p className="text-xs text-slate-500">Dueño: Maria</p>
                    </td>
                    <td className="py-4 text-slate-600 max-w-[200px] truncate">Control sano post-cirugía</td>
                    <td className="py-4">
                      <button onClick={() => handleNotify("Maria", "Niño")} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 font-bold text-white transition hover:scale-[1.02]">
                        <Smartphone className="w-4 h-4"/> Enviar
                      </button>
                    </td>
                 </tr>
                 
                 <tr className="border-b border-pink-50 transition hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 opacity-50">
                    <td className="py-4 pl-2">
                      <div className="flex items-center gap-1 text-green-600 font-bold text-xs w-max"><CheckCircle className="w-4 h-4"/> LISTO</div>
                    </td>
                    <td className="py-4 text-slate-800">
                      <p className="font-bold line-through">Athos</p>
                    </td>
                    <td className="py-4 text-slate-600 max-w-[200px] truncate">Desparasitación interna</td>
                    <td className="py-4">
                      <span className="text-xs text-slate-500">Notificado ayer</span>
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
export default Recordatorios;
