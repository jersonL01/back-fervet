import { X, PawPrint } from "lucide-react";
import type { MascotaType } from "../../page/crud/Mascota";
import { useEffect } from "react";

type MascotaDetailModalProps = {
  mascota: MascotaType | null;
  isOpen: boolean;
  onClose: () => void;
};

const MascotaDetailModal = ({ mascota, isOpen, onClose }: MascotaDetailModalProps) => {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !mascota) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-indigo-950/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-6 py-4">
          <div className="flex items-center gap-3">
            <PawPrint className="h-6 w-6 text-purple-600" />
            <h2 className="text-xl font-bold text-slate-800">Ficha Clínica Completa</h2>
          </div>
          <button 
            onClick={onClose}
            className="rounded-full bg-white p-2 text-slate-400 shadow-sm transition hover:bg-pink-100 hover:text-pink-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          <div className="mx-auto max-w-4xl space-y-8">
            
            {/* Sección: Información del paciente */}
            <section className="overflow-hidden rounded-2xl border border-purple-100 bg-white">
              <div className="bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-2 text-sm font-semibold tracking-wide text-white">
                Información del paciente
              </div>
              <div className="flex flex-col gap-8 p-6 md:flex-row">
                {/* Foto y Estado */}
                <div className="flex w-full flex-col items-center gap-4 md:w-1/4">
                  <div className="aspect-square w-40 overflow-hidden rounded-2xl border-4 border-pink-50 bg-slate-100 shadow-inner">
                    {mascota.foto_url ? (
                      <img src={mascota.foto_url} alt={mascota.nombre} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-6xl text-slate-300 font-light">
                        ?
                      </div>
                    )}
                  </div>
                  
                  {/* Status Options (Mockup) */}
                  <div className="flex w-full flex-col gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="estado" defaultChecked className="accent-pink-500" /> <span>Activo</span></label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="estado" className="accent-pink-500" /> <span>Fallecido</span></label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="estado" className="accent-pink-500" /> <span>Extraviado</span></label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="radio" name="estado" className="accent-pink-500" /> <span>Regalado</span></label>
                  </div>
                </div>

                {/* Patient Fields */}
                <div className="grid flex-1 grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Nombre</label>
                    <input type="text" defaultValue={mascota.nombre} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800 outline-none focus:border-purple-400 focus:bg-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Código</label>
                    <input type="text" defaultValue={mascota.codigo || ""} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-400 focus:bg-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Especie</label>
                    <select defaultValue={mascota.especie} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-400 focus:bg-white">
                      <option value="Perro">Perro</option>
                      <option value="Gato">Gato</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Raza</label>
                    <input type="text" defaultValue={mascota.raza} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-400 focus:bg-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Sexo</label>
                    <select defaultValue={mascota.sexo} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-400 focus:bg-white">
                      <option value="Macho">Macho</option>
                      <option value="Hembra">Hembra</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Edad Registrada</label>
                    <input type="text" defaultValue={mascota.edad} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-400 focus:bg-white" />
                  </div>
                  
                  {/* Nuevos campos UI basados en el requerimiento del cliente */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Color</label>
                    <input type="text" placeholder="Ej: Blanco con negro" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-400 focus:bg-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Tatuaje / Chip</label>
                    <input type="text" placeholder="Número de chip" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-400 focus:bg-white" />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-500">Observaciones</label>
                    <textarea defaultValue={mascota.descripcion} rows={3} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-purple-400 focus:bg-white"></textarea>
                  </div>
                  <div className="col-span-2 flex items-center gap-2 mt-2">
                     <input type="checkbox" id="esterilizado" className="h-4 w-4 rounded border-slate-300 accent-pink-500 focus:ring-pink-500" />
                     <label htmlFor="esterilizado" className="text-sm text-slate-700">Paciente Esterilizado / Castrado</label>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección: Próximas Fechas */}
            <section className="overflow-hidden rounded-2xl border border-sky-100 bg-white">
              <div className="bg-gradient-to-r from-sky-600 to-indigo-500 px-4 py-2 text-sm font-semibold tracking-wide text-white">
                Próximas fechas preventivas
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Fila 1 */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Próxima Vacunación 1</label>
                    <input type="date" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-400 focus:bg-white" />
                  </div>
                  <div className="space-y-1 lg:col-span-2">
                    <label className="text-xs font-semibold text-slate-500">Nombre de la vacuna</label>
                    <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-400 focus:bg-white">
                      <option>Seleccione vacuna múltiple...</option>
                      <option>Sextuple</option>
                      <option>Octuple</option>
                      <option>Triple Felina</option>
                    </select>
                  </div>

                  {/* Fila 2 */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Próx. Vac. Antirrábica</label>
                    <input type="date" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-400 focus:bg-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Próxima Desparasitación</label>
                    <input type="date" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-400 focus:bg-white" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-500">Próximo Control</label>
                    <input type="date" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-sky-400 focus:bg-white" />
                  </div>
                </div>
              </div>
            </section>

            {/* Sección: Información del Cliente */}
            <section className="overflow-hidden rounded-2xl border border-emerald-100 bg-white">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-400 px-4 py-2 text-sm font-semibold tracking-wide text-white">
                Información del cliente
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-500">Nombre del Propietario</label>
                      <p className="font-medium text-purple-700">
                        {mascota.clientes ? `${mascota.clientes.nombres} ${mascota.clientes.apellidos}` : "Sin dueño asignado"}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-500">RUT Dueño</label>
                      <p className="text-sm text-slate-800">{mascota.clientes?.rut || "N/A"}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500">Teléfono</label>
                      <input type="text" readOnly defaultValue={mascota.clientes?.telefono || ""} className="w-full rounded-xl border border-transparent bg-slate-100 px-3 py-2 text-sm text-slate-800 outline-none" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-500">Email</label>
                      <input type="text" readOnly defaultValue={mascota.clientes?.email || ""} className="w-full rounded-xl border border-transparent bg-slate-100 px-3 py-2 text-sm text-slate-800 outline-none" />
                    </div>
                    <div className="col-span-2 flex items-center gap-2 mt-4">
                     <input type="checkbox" id="deuda" className="h-4 w-4 rounded border-slate-300 accent-red-500 focus:ring-red-500" />
                     <label htmlFor="deuda" className="text-sm font-medium text-red-600">Cliente tiene deuda pendiente</label>
                  </div>
                  </div>

                </div>
              </div>
            </section>

          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 bg-slate-50/50 p-4">
          <div className="mx-auto flex max-w-4xl justify-end gap-3">
            <button 
              onClick={onClose}
              className="rounded-2xl px-6 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-200"
            >
              Cancelar
            </button>
            <button 
              onClick={onClose}
              className="rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-2.5 text-sm font-medium text-white shadow-md transition hover:scale-105"
            >
              Guardar Ficha
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MascotaDetailModal;
