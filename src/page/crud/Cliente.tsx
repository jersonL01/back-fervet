import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import ClientesHeader from "../../components/clientes/ClientesHeader";
import ClientesForm from "../../components/clientes/ClientesForm";
import ClientesTable from "../../components/clientes/ClientesTable";
import Swal from "sweetalert2";

export type ClienteType = {
  id: number;
  rut: string;
  nombres: string;
  apellidos: string;
  telefono: string;
  email: string;
  direccion: string;
};

export type ClienteFormType = Omit<ClienteType, 'id'> & { id?: number };

const Cliente = () => {
  const [clientes, setClientes] = useState<ClienteType[]>([]);
  const [editingCliente, setEditingCliente] = useState<ClienteType | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchClientes = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("clientes")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error("Error al cargar clientes:", error);
      // Solo mostramos alerta si no es un error de "tabla no existe"
      // Si la tabla no existe, mostraremos los locales para que la UI no se rompa (opcionalmente)
      if (error.code !== "42P01") {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: error.message || "No se pudieron cargar los clientes",
        });
      }
      setLoading(false);
      return;
    }

    setClientes((data as ClienteType[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  const agregarCliente = async (cliente: ClienteFormType) => {
    try {
      const { error } = await supabase.from("clientes").insert([
        {
          rut: cliente.rut,
          nombres: cliente.nombres,
          apellidos: cliente.apellidos,
          telefono: cliente.telefono,
          email: cliente.email,
          direccion: cliente.direccion,
        },
      ]);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Cliente agregado",
        text: "El cliente fue registrado correctamente",
        confirmButtonText: "Aceptar",
      });

      await fetchClientes();
    } catch (error: any) {
      console.error("Error al agregar cliente:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo agregar el cliente. Verifica de tener la tabla 'clientes' en Supabase.",
      });
    }
  };

  const actualizarCliente = async (cliente: ClienteFormType) => {
    try {
      const { error } = await supabase
        .from("clientes")
        .update({
          rut: cliente.rut,
          nombres: cliente.nombres,
          apellidos: cliente.apellidos,
          telefono: cliente.telefono,
          email: cliente.email,
          direccion: cliente.direccion,
        })
        .eq("id", cliente.id);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Cliente actualizado",
        text: "Los cambios se guardaron correctamente",
        confirmButtonText: "Aceptar",
      });

      setEditingCliente(null);
      await fetchClientes();
    } catch (error: any) {
      console.error("Error al actualizar cliente:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo actualizar el cliente",
      });
    }
  };

  const eliminarCliente = async (id: number) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar cliente?",
      text: "Esta acción no se puede deshacer",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      const { error } = await supabase.from("clientes").delete().eq("id", id);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Eliminado",
        text: "El cliente fue eliminado correctamente",
        confirmButtonText: "Aceptar",
      });

      await fetchClientes();
    } catch (error: any) {
      console.error("Error al eliminar cliente:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo eliminar el cliente",
      });
    }
  };

  return (
    <div className="space-y-6">
      <ClientesHeader />

      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">
        <ClientesForm
          onAdd={agregarCliente}
          onUpdate={actualizarCliente}
          editingCliente={editingCliente}
          onCancelEdit={() => setEditingCliente(null)}
        />

        <ClientesTable
          clientes={clientes}
          onDelete={eliminarCliente}
          onEdit={setEditingCliente}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Cliente;
