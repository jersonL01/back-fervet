import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import ReservasHeader from "../../components/reservas/ReservasHeader";
import ReservasForm from "../../components/reservas/ReservasForm";
import ReservasTable from "../../components/reservas/ReservasTable";
import Swal from "sweetalert2";

export type ReservaType = {
  id: number;
  cliente_id: number;
  fecha: string;
  hora: string;
  motivo: string;
  estado: string; // 'Pendiente', 'Completada', 'Cancelada'
  clientes?: { nombres: string; apellidos: string; rut: string };
};

export type ReservaFormType = {
  id?: number;
  cliente_id: number;
  fecha: string;
  hora: string;
  motivo: string;
  estado: "Pendiente" | "Completada" | "Cancelada";
};

const Reserva = () => {
  const [reservas, setReservas] = useState<ReservaType[]>([]);
  const [clientes, setClientes] = useState<{id: number; nombres: string; apellidos: string}[]>([]);
  const [editingReserva, setEditingReserva] = useState<ReservaType | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);

    const [reservasRes, clientesRes] = await Promise.all([
      supabase
        .from("reservas")
        .select("*, clientes(nombres, apellidos, rut)")
        .order("fecha", { ascending: true })
        .order("hora", { ascending: true }),
      supabase
        .from("clientes")
        .select("id, nombres, apellidos")
        .order("nombres", { ascending: true })
    ]);

    if (reservasRes.error) {
      console.error("Error al cargar reservas:", reservasRes.error);
      if (reservasRes.error.code !== "42P01") {
        await Swal.fire({
          icon: "error",
          title: "Error",
          text: reservasRes.error.message || "No se pudieron cargar las reservas",
        });
      }
    } else {
      setReservas((reservasRes.data as unknown as ReservaType[]) || []);
    }

    if (!clientesRes.error) {
      setClientes(clientesRes.data || []);
    }

    setLoading(false);
  };

  const fetchReservas = async () => {
    const { data, error } = await supabase
      .from("reservas")
      .select("*, clientes(nombres, apellidos, rut)")
      .order("fecha", { ascending: true })
      .order("hora", { ascending: true });
    
    if (!error) {
      setReservas((data as unknown as ReservaType[]) || []);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const agregarReserva = async (reserva: ReservaFormType) => {
    try {
      const { error } = await supabase.from("reservas").insert([
        {
          cliente_id: reserva.cliente_id,
          fecha: reserva.fecha,
          hora: reserva.hora,
          motivo: reserva.motivo,
          estado: reserva.estado,
        },
      ]);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Reserva agendada",
        text: "La cita fue registrada correctamente",
        confirmButtonText: "Aceptar",
      });

      await fetchReservas();
    } catch (error: any) {
      console.error("Error al agendar reserva:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo agendar. Verifica crear la tabla 'reservas' en Supabase",
      });
    }
  };

  const actualizarReserva = async (reserva: ReservaFormType) => {
    try {
      const { error } = await supabase
        .from("reservas")
        .update({
          cliente_id: reserva.cliente_id,
          fecha: reserva.fecha,
          hora: reserva.hora,
          motivo: reserva.motivo,
          estado: reserva.estado,
        })
        .eq("id", reserva.id);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Reserva actualizada",
        text: "Los cambios se guardaron correctamente",
        confirmButtonText: "Aceptar",
      });

      setEditingReserva(null);
      await fetchReservas();
    } catch (error: any) {
      console.error("Error al actualizar reserva:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo actualizar la reserva",
      });
    }
  };

  const eliminarReserva = async (id: number) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar reserva?",
      text: "Esta acción anulará la cita y no se puede deshacer",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      const { error } = await supabase.from("reservas").delete().eq("id", id);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Eliminada",
        text: "La reserva fue eliminada correctamente",
        confirmButtonText: "Aceptar",
      });

      await fetchReservas();
    } catch (error: any) {
      console.error("Error al eliminar reserva:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo eliminar la reserva",
      });
    }
  };

  return (
    <div className="space-y-6">
      <ReservasHeader />

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <ReservasForm
          onAdd={agregarReserva}
          onUpdate={actualizarReserva}
          editingReserva={editingReserva}
          onCancelEdit={() => setEditingReserva(null)}
          clientes={clientes}
        />

        <ReservasTable
          reservas={reservas}
          onDelete={eliminarReserva}
          onEdit={setEditingReserva}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Reserva;
