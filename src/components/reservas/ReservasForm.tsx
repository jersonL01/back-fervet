import { useEffect, useState } from "react";
import Select from "react-select";
import type { ReservaFormType, ReservaType } from "../../page/crud/Reserva";

type ReservasFormProps = {
  onAdd: (reserva: ReservaFormType) => Promise<void> | void;
  onUpdate: (reserva: ReservaFormType) => Promise<void> | void;
  editingReserva: ReservaType | null;
  onCancelEdit: () => void;
  clientes: { id: number; nombres: string; apellidos: string }[];
};

const initialForm = {
  id: "",
  cliente_id: "",
  fecha: "",
  hora: "",
  motivo: "",
  estado: "Pendiente",
};

const ReservasForm = ({
  onAdd,
  onUpdate,
  editingReserva,
  onCancelEdit,
  clientes,
}: ReservasFormProps) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingReserva) {
      setForm({
        id: String(editingReserva.id),
        cliente_id: String(editingReserva.cliente_id),
        fecha: editingReserva.fecha,
        hora: editingReserva.hora,
        motivo: editingReserva.motivo,
        estado: editingReserva.estado,
      });
    } else {
      setForm(initialForm);
    }
  }, [editingReserva]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.cliente_id.trim() || !form.fecha.trim() || !form.hora.trim() || !form.motivo.trim()) {
      return;
    }

    const data: ReservaFormType = {
      id: form.id ? Number(form.id) : undefined,
      cliente_id: Number(form.cliente_id),
      fecha: form.fecha,
      hora: form.hora,
      motivo: form.motivo.trim(),
      estado: form.estado as "Pendiente" | "Completada" | "Cancelada",
    };

    if (editingReserva) {
      await onUpdate(data);
    } else {
      await onAdd(data);
    }

    setForm(initialForm);
  };

  const clientOptions = clientes.map((c) => ({
    value: String(c.id),
    label: `${c.nombres} ${c.apellidos}`,
  }));

  const selectedClient = clientOptions.find((opt) => opt.value === form.cliente_id) || null;

  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
        {editingReserva ? "Editar reserva" : "Agendar reserva"}
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Completar datos de la cita con el cliente.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <Select
          options={clientOptions}
          value={selectedClient}
          onChange={(opt) =>
            setForm((prev) => ({ ...prev, cliente_id: opt ? opt.value : "" }))
          }
          placeholder="Buscar cliente *"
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
              "&:hover": {
                borderColor: "#c084fc",
              },
            }),
            menu: (base) => ({
              ...base,
              borderRadius: "1rem",
              overflow: "hidden",
              zIndex: 50,
            }),
            option: (base, state) => ({
              ...base,
              backgroundColor: state.isSelected
                ? "#c084fc"
                : state.isFocused
                ? "#faf5ff"
                : "white",
              color: state.isSelected ? "white" : "#334155",
              cursor: "pointer",
            }),
            valueContainer: (base) => ({
              ...base,
              padding: "0 8px",
            }),
          }}
        />

        <input
          type="date"
          name="fecha"
          value={form.fecha}
          onChange={handleChange}
          required
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
        />

        <input
          type="time"
          name="hora"
          value={form.hora}
          onChange={handleChange}
          required
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 text-slate-700"
        />

        <select
          name="estado"
          value={form.estado}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        >
          <option value="Pendiente">Pendiente</option>
          <option value="Completada">Completada</option>
          <option value="Cancelada">Cancelada</option>
        </select>

        <textarea
          name="motivo"
          placeholder="Motivo de la cita *"
          value={form.motivo}
          onChange={handleChange}
          required
          rows={3}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 font-medium text-white shadow-sm transition hover:scale-[1.02]"
          >
            {editingReserva ? "Guardar cambios" : "Agendar cita"}
          </button>

          {editingReserva && (
            <button
              type="button"
              onClick={() => {
                setForm(initialForm);
                onCancelEdit();
              }}
              className="rounded-2xl border border-pink-100 bg-white px-4 py-3 font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ReservasForm;
