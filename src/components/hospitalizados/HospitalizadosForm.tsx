import { useState, useEffect } from "react";
import Select from "react-select";
import type { MascotaType } from "../../page/crud/Mascota";

export type HospitalizadoFormType = {
  id?: number;
  mascota_id: number;
  motivo_ingreso: string;
  fecha_ingreso: string;
  estado: string;
};

export type HospitalizadoType = {
  id: number;
  mascota_id: number;
  motivo_ingreso: string;
  fecha_ingreso: string;
  estado: string;
  mascotas?: MascotaType;
};

type HospitalizadosFormProps = {
  onAdd: (h: HospitalizadoFormType) => Promise<void> | void;
  onUpdate: (h: HospitalizadoFormType) => Promise<void> | void;
  editingHospitalizado: HospitalizadoType | null;
  onCancelEdit: () => void;
  mascotas: MascotaType[];
};

const initialForm = {
  id: "",
  mascota_id: "",
  motivo_ingreso: "",
  fecha_ingreso: "",
  estado: "Hospitalizado",
};

const HospitalizadosForm = ({
  onAdd,
  onUpdate,
  editingHospitalizado,
  onCancelEdit,
  mascotas,
}: HospitalizadosFormProps) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingHospitalizado) {
      setForm({
        id: String(editingHospitalizado.id),
        mascota_id: String(editingHospitalizado.mascota_id),
        motivo_ingreso: editingHospitalizado.motivo_ingreso || "",
        fecha_ingreso: editingHospitalizado.fecha_ingreso || "",
        estado: editingHospitalizado.estado || "Hospitalizado",
      });
    } else {
      setForm(initialForm);
    }
  }, [editingHospitalizado]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.mascota_id.trim() || !form.fecha_ingreso.trim() || !form.motivo_ingreso.trim()) return;

    const data: HospitalizadoFormType = {
      id: form.id ? Number(form.id) : undefined,
      mascota_id: Number(form.mascota_id),
      motivo_ingreso: form.motivo_ingreso.trim(),
      fecha_ingreso: form.fecha_ingreso,
      estado: form.estado,
    };

    if (editingHospitalizado) {
      await onUpdate(data);
    } else {
      await onAdd(data);
    }
    setForm(initialForm);
  };

  const mascotaOptions = mascotas.map((m) => ({
    value: String(m.id),
    label: `${m.nombre} - ${m.especie} (${m.clientes ? m.clientes.nombres : "Sin dueño"})`,
  }));

  const selectedMascota = mascotaOptions.find((opt) => opt.value === form.mascota_id) || null;

  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
        {editingHospitalizado ? "Editar ingreso" : "Ingresar paciente"}
      </h3>
      <p className="mt-1 text-sm text-slate-500">Registra una nueva hospitalización.</p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <Select
          options={mascotaOptions}
          value={selectedMascota}
          onChange={(opt) => setForm((prev) => ({ ...prev, mascota_id: opt ? opt.value : "" }))}
          placeholder="Buscar paciente *"
          isClearable
          isSearchable
          styles={{
            control: (base, state) => ({
              ...base,
              borderRadius: "1rem",
              borderColor: state.isFocused ? "#c084fc" : "#fce7f3",
              backgroundColor: "rgba(253, 242, 248, 0.4)",
              padding: "0.15rem",
              minHeight: "3.25rem",
              boxShadow: "none",
              "&:hover": { borderColor: "#c084fc" },
            }),
            menu: (base) => ({ ...base, borderRadius: "1rem", overflow: "hidden", zIndex: 50 }),
            option: (base, state) => ({
              ...base,
              backgroundColor: state.isSelected ? "#c084fc" : state.isFocused ? "#faf5ff" : "white",
              color: state.isSelected ? "white" : "#334155",
              cursor: "pointer",
            }),
            valueContainer: (base) => ({ ...base, padding: "0 8px" }),
          }}
        />

        <input
          type="date"
          name="fecha_ingreso"
          value={form.fecha_ingreso}
          onChange={handleChange}
          required
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
        />

        <textarea
          name="motivo_ingreso"
          placeholder="Motivo de hospitalización *"
          value={form.motivo_ingreso}
          onChange={handleChange}
          required
          rows={3}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
        />

        <select
          name="estado"
          value={form.estado}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
        >
          <option value="Hospitalizado">Hospitalizado</option>
          <option value="Alta Medica">Alta Médica</option>
          <option value="Retirado">Retirado sin alta</option>
          <option value="Fallecido">Fallecido</option>
        </select>

        <div className="flex gap-3">
          <button type="submit" className="flex-1 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 font-medium text-white shadow-sm transition hover:scale-[1.02]">
            {editingHospitalizado ? "Guardar" : "Hospitalizar"}
          </button>
          {editingHospitalizado && (
            <button type="button" onClick={() => { setForm(initialForm); onCancelEdit(); }} className="rounded-2xl border border-pink-100 bg-white px-4 py-3 font-medium text-slate-600 transition hover:bg-slate-50">
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default HospitalizadosForm;
