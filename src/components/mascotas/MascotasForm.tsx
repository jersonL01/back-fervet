import { useEffect, useState } from "react";
import type { MascotaType } from "../../page/crud/Mascota";

type MascotasFormProps = {
  onAdd: (mascota: Omit<MascotaType, "id">) => void;
  onUpdate: (mascota: MascotaType) => void;
  editingMascota: MascotaType | null;
  onCancelEdit: () => void;
};

const initialForm = {
  nombre: "",
  especie: "",
  raza: "",
  edad: "",
  foto: "",
};

const MascotasForm = ({
  onAdd,
  onUpdate,
  editingMascota,
  onCancelEdit,
}: MascotasFormProps) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingMascota) {
      setForm({
        nombre: editingMascota.nombre,
        especie: editingMascota.especie,
        raza: editingMascota.raza,
        edad: editingMascota.edad,
        foto: editingMascota.foto,
      });
    } else {
      setForm(initialForm);
    }
  }, [editingMascota]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setForm((prev) => ({
      ...prev,
      foto: imageUrl,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.nombre || !form.especie || !form.raza || !form.edad) {
      return;
    }

    if (editingMascota) {
      onUpdate({
        id: editingMascota.id,
        ...form,
      });
    } else {
      onAdd(form);
    }

    setForm(initialForm);
  };

  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm">
      <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
        {editingMascota ? "Editar mascota" : "Agregar mascota"}
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Completa la información del paciente.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <div>
        <label className="mb-2 block text-sm font-medium text-slate-600">
          Especie
        </label>

        <select
          name="especie"
          value={form.especie}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              especie: e.target.value,
            }))
          }
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        >
          <option value="">Selecciona una especie</option>
          <option value="Gato">Gato</option>
          <option value="Perro">Perro</option>
        </select>
      </div>

        <input
          type="text"
          name="raza"
          placeholder="Raza"
          value={form.raza}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <input
          type="text"
          name="edad"
          placeholder="Edad"
          value={form.edad}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Seleccionar foto
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 text-sm outline-none transition file:mr-4 file:rounded-xl file:border-0 file:bg-gradient-to-r file:from-pink-500 file:to-purple-600 file:px-4 file:py-2 file:text-white hover:file:opacity-90"
          />
        </div>

        {form.foto && (
          <div className="rounded-2xl border border-pink-100 bg-pink-50/30 p-3">
            <p className="mb-3 text-sm font-medium text-slate-600">
              Vista previa
            </p>
            <img
              src={form.foto}
              alt="Vista previa de mascota"
              className="h-40 w-full rounded-2xl object-cover"
            />
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 font-medium text-white shadow-sm"
          >
            {editingMascota ? "Guardar cambios" : "Agregar mascota"}
          </button>

          {editingMascota && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="rounded-2xl border border-pink-100 bg-white px-4 py-3 font-medium text-slate-600"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MascotasForm;