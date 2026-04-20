import { useEffect, useState } from "react";
import type { MascotaFormType, MascotaType } from "../../page/crud/Mascota";

type MascotasFormProps = {
  onAdd: (mascota: MascotaFormType) => Promise<void> | void;
  onUpdate: (mascota: MascotaFormType) => Promise<void> | void;
  editingMascota: MascotaType | null;
  onCancelEdit: () => void;
};

const initialForm = {
  id: "",
  codigo: "",
  nombre: "",
  especie: "",
  raza: "",
  sexo: "",
  edad: "",
  descripcion: "",
};

const MascotasForm = ({
  onAdd,
  onUpdate,
  editingMascota,
  onCancelEdit,
}: MascotasFormProps) => {
  const [form, setForm] = useState(initialForm);
  const [fotoFile, setFotoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (editingMascota) {
      setForm({
        id: String(editingMascota.id),
        codigo:
          editingMascota.codigo !== null && editingMascota.codigo !== undefined
            ? String(editingMascota.codigo)
            : "",
        nombre: editingMascota.nombre,
        especie: editingMascota.especie,
        raza: editingMascota.raza,
        sexo: editingMascota.sexo,
        edad: editingMascota.edad,
        descripcion: editingMascota.descripcion,
      });

      setPreviewUrl(editingMascota.foto_url || "");
      setFotoFile(null);
    } else {
      setForm(initialForm);
      setPreviewUrl("");
      setFotoFile(null);
    }
  }, [editingMascota]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFotoFile(file);

    if (file) {
      const localPreview = URL.createObjectURL(file);
      setPreviewUrl(localPreview);
    } else {
      setPreviewUrl(editingMascota?.foto_url || "");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.nombre.trim() ||
      !form.especie.trim() ||
      !form.raza.trim() ||
      !form.sexo.trim() ||
      !form.edad.trim() ||
      !form.descripcion.trim()
    ) {
      return;
    }

    if (!editingMascota && !fotoFile) {
      return;
    }

    const data: MascotaFormType = {
      id: form.id ? Number(form.id) : undefined,
      codigo: form.codigo.trim() ? Number(form.codigo) : null,
      nombre: form.nombre.trim(),
      especie: form.especie as "Gato" | "Perro",
      raza: form.raza.trim(),
      sexo: form.sexo as "Macho" | "Hembra",
      edad: form.edad.trim(),
      descripcion: form.descripcion.trim(),
      fotoFile,
      foto_url: editingMascota?.foto_url || "",
    };

    if (editingMascota) {
      await onUpdate(data);
    } else {
      await onAdd(data);
    }

    setForm(initialForm);
    setFotoFile(null);
    setPreviewUrl("");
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
          type="number"
          name="codigo"
          placeholder="Código"
          value={form.codigo}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <select
          name="especie"
          value={form.especie}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        >
          <option value="">Selecciona una especie</option>
          <option value="Gato">Gato</option>
          <option value="Perro">Perro</option>
        </select>

        <input
          type="text"
          name="raza"
          placeholder="Raza"
          value={form.raza}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <select
          name="sexo"
          value={form.sexo}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        >
          <option value="">Selecciona el sexo</option>
          <option value="Macho">Macho</option>
          <option value="Hembra">Hembra</option>
        </select>

        <input
          type="text"
          name="edad"
          placeholder="Edad"
          value={form.edad}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <textarea
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={handleChange}
          rows={4}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition file:mr-4 file:rounded-xl file:border-0 file:bg-purple-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-purple-700"
        />

        {previewUrl && (
          <div className="rounded-2xl border border-pink-100 bg-pink-50/30 p-3">
            <p className="mb-3 text-sm font-medium text-slate-600">
              Vista previa
            </p>
            <img
              src={previewUrl}
              alt="Vista previa"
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
              onClick={() => {
                setForm(initialForm);
                setFotoFile(null);
                setPreviewUrl("");
                onCancelEdit();
              }}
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