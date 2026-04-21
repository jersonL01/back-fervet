import type { MascotaType } from "../../page/crud/Mascota";


type HospitalizadosCardProps = {
  mascota: MascotaType;
};

const HospitalizadosCard = ({ mascota }: HospitalizadosCardProps) => {
  const nombreCompleto = mascota.clientes
    ? `${mascota.nombre} ${mascota.clientes.apellidos}`.toUpperCase()
    : mascota.nombre.toUpperCase();

  const codeDisplay = mascota.codigo ? `(${mascota.codigo})` : "";

  return (
    <div className="flex w-full flex-col gap-5 rounded-[2rem] border border-pink-100 bg-white p-5 shadow-sm transition-all hover:shadow-md sm:flex-row sm:items-start text-slate-700">
      
      {/* Left side: Photo */}
      <div className="flex shrink-0 justify-center">
        <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-2xl border-4 border-pink-50 bg-slate-50 shadow-inner">
          {mascota.foto_url ? (
            <img
              src={mascota.foto_url}
              alt={mascota.nombre}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-6xl font-light text-slate-300">?</span>
          )}
        </div>
      </div>

      {/* Right side: Information */}
      <div className="flex w-full flex-col justify-between space-y-3">
        {/* Info Rows */}
        <div className="space-y-1.5 text-sm">
          <div className="flex">
            <span className="w-24 font-medium text-slate-500">Nombre</span>
            <span className="font-semibold text-slate-800">
              {nombreCompleto} <span className="text-slate-400 font-normal">{codeDisplay}</span>
            </span>
          </div>
          <div className="flex">
            <span className="w-24 font-medium text-slate-500">Especie</span>
            <span>{mascota.especie === "Gato" ? "Felino" : mascota.especie === "Perro" ? "Canino" : mascota.especie}</span>
          </div>
          <div className="flex">
            <span className="w-24 font-medium text-slate-500">Raza</span>
            <span className="text-cyan-600 underline cursor-pointer hover:text-cyan-800">{mascota.raza || "Mestizo"}</span>
          </div>
          <div className="flex">
            <span className="w-24 font-medium text-slate-500">Sexo</span>
            <span>{mascota.sexo}</span>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-cyan-500">
          <button className="hover:underline hover:text-cyan-700">Datos de la mascota</button>
          <span className="text-slate-300">|</span>
          <button className="hover:underline hover:text-cyan-700">Historial</button>
          <span className="text-slate-300">|</span>
          <button className="hover:underline hover:text-cyan-700">Consulta</button>
          <span className="text-slate-300">|</span>
          <button className="hover:underline hover:text-cyan-700">Reservas cirugía</button>
          <span className="text-slate-300">|</span>
          <button className="hover:underline hover:text-cyan-700">Peluqueria</button>
          <span className="text-slate-300">|</span>
          <button className="hover:underline hover:text-cyan-700">Hotel</button>
          <span className="text-slate-300">|</span>
          <button className="hover:underline hover:text-cyan-700">S. de espera</button>
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap gap-3 pt-2">
          <select className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 outline-none hover:border-pink-300 focus:border-pink-400">
            <option>-Lab. clínico-</option>
            <option>Solicitar exámenes</option>
            <option>Ver resultados</option>
          </select>
          <select className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 outline-none hover:border-pink-300 focus:border-pink-400">
            <option>-Fichas complementarias-</option>
            <option>Ficha anestésica</option>
            <option>Ficha de fluidoterapia</option>
          </select>
          <select className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 outline-none hover:border-pink-300 focus:border-pink-400">
            <option>-Informes-</option>
            <option>Informe médico</option>
            <option>Consentimiento</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default HospitalizadosCard;
