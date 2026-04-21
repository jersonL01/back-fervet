import { useEffect, useState } from "react";
import type { ClienteFormType, ClienteType } from "../../page/crud/Cliente";
import Swal from "sweetalert2";

type ClientesFormProps = {
  onAdd: (cliente: ClienteFormType) => Promise<void> | void;
  onUpdate: (cliente: ClienteFormType) => Promise<void> | void;
  editingCliente: ClienteType | null;
  onCancelEdit: () => void;
};

const initialForm = {
  id: "",
  rut: "",
  nombres: "",
  apellidos: "",
  telefono: "",
  email: "",
  direccion: "",
};

// Utilities for formatting
const formatRut = (rut: string) => {
  let value = rut.replace(/[^0-9kK]/g, "").toUpperCase();
  if (value.length > 1) {
    value = value.slice(0, -1) + "-" + value.slice(-1);
    const body = value.slice(0, -2);
    const dv = value.slice(-2);
    const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return formattedBody + dv;
  }
  return value;
};

const formatPhone = (phone: string) => {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length > 9) return cleaned.slice(0, 11);
  return cleaned;
};

const ClientesForm = ({
  onAdd,
  onUpdate,
  editingCliente,
  onCancelEdit,
}: ClientesFormProps) => {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingCliente) {
      setForm({
        id: String(editingCliente.id),
        rut: editingCliente.rut,
        nombres: editingCliente.nombres,
        apellidos: editingCliente.apellidos,
        telefono: editingCliente.telefono,
        email: editingCliente.email || "",
        direccion: editingCliente.direccion || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [editingCliente]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    if (name === "rut") {
      formattedValue = formatRut(value);
    } else if (name === "telefono") {
      formattedValue = formatPhone(value);
    }

    setForm((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));
  };

  const validateForm = () => {
    if (!form.nombres.trim() || !form.apellidos.trim() || !form.rut.trim() || !form.telefono.trim()) {
      Swal.fire({ icon: "error", title: "Campos incompletos", text: "Por favor, completa todos los campos obligatorios (*)" });
      return false;
    }

    if (form.rut.length < 8) {
      Swal.fire({ icon: "error", title: "RUT Inválido", text: "El formato de RUT ingresado no es válido." });
      return false;
    }

    if (form.telefono.length < 8) {
      Swal.fire({ icon: "error", title: "Teléfono Inválido", text: "Debe contener al menos 8 dígitos." });
      return false;
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      Swal.fire({ icon: "error", title: "Email Inválido", text: "Por favor, ingresa un correo electrónico válido." });
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;
    setIsSubmitting(true);

    try {
      const data: ClienteFormType = {
        id: form.id ? Number(form.id) : undefined,
        rut: form.rut.trim(),
        nombres: form.nombres.trim(),
        apellidos: form.apellidos.trim(),
        telefono: form.telefono.trim(),
        email: form.email.trim(),
        direccion: form.direccion.trim(),
      };

      if (editingCliente) {
        await onUpdate(data);
      } else {
        await onAdd(data);
      }

      setForm(initialForm);
    } catch (error) {
       console.error("Error submitting form", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm self-start">
      <h3 className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-xl font-bold text-transparent">
        {editingCliente ? "Editar cliente" : "Agregar cliente"}
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Completa la información del propietario.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <input
          type="text"
          name="rut"
          placeholder="RUT / DNI *"
          maxLength={12}
          value={form.rut}
          onChange={handleChange}
          required
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 font-mono"
        />

        <input
          type="text"
          name="nombres"
          placeholder="Nombres *"
          value={form.nombres}
          onChange={handleChange}
          required
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <input
          type="text"
          name="apellidos"
          placeholder="Apellidos *"
          value={form.apellidos}
          onChange={handleChange}
          required
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <input
          type="tel"
          name="telefono"
          placeholder="Teléfono (ej. 987654321) *"
          maxLength={11}
          value={form.telefono}
          onChange={handleChange}
          required
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <input
          type="email"
          name="email"
          placeholder="Correo Electrónico"
          value={form.email}
          onChange={handleChange}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400"
        />

        <textarea
          name="direccion"
          placeholder="Dirección"
          value={form.direccion}
          onChange={handleChange}
          rows={3}
          className="w-full rounded-2xl border border-pink-100 bg-pink-50/40 px-4 py-3 outline-none transition focus:border-purple-400 resize-none"
        />

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-3 font-medium text-white shadow-sm transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Procesando..." : (editingCliente ? "Guardar cambios" : "Agregar cliente")}
          </button>

          {editingCliente && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => {
                setForm(initialForm);
                onCancelEdit();
              }}
              className="rounded-2xl border border-pink-100 bg-white px-4 py-3 font-medium text-slate-600 hover:bg-slate-50 transition disabled:opacity-50"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ClientesForm;
