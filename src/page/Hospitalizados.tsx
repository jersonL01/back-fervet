import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import type { MascotaType } from "./crud/Mascota";
import type { HospitalizadoType, HospitalizadoFormType } from "../components/hospitalizados/HospitalizadosForm";
import HospitalizadosHeader from "../components/hospitalizados/HospitalizadosHeader";
import HospitalizadosForm from "../components/hospitalizados/HospitalizadosForm";
import HospitalizadosTable from "../components/hospitalizados/HospitalizadosTable";
import Swal from "sweetalert2";

const Hospitalizados = () => {
  const [hospitalizados, setHospitalizados] = useState<HospitalizadoType[]>([]);
  const [mascotas, setMascotas] = useState<MascotaType[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<HospitalizadoType | null>(null);

  const fetchDatos = async () => {
    setLoading(true);
    
    // Fetch Mascotas para el Formulario
    const { data: mData } = await supabase
      .from("mascotas")
      .select("*, clientes(nombres, apellidos, rut)")
      .order("nombre", { ascending: true });
    
    if (mData) setMascotas(mData as unknown as MascotaType[]);

    // Fetch Hospitalizados para la Tabla
    const { data: hData, error } = await supabase
      .from("hospitalizados")
      .select("*, mascotas(*, clientes(nombres, apellidos, rut))")
      .order("id", { ascending: false });

    if (error && error.code !== "42P01") {
      console.error(error);
    } else {
      setHospitalizados((hData as unknown as HospitalizadoType[]) || []);
    }
    
    setLoading(false);
  };

  useEffect(() => {
    fetchDatos();
  }, []);

  const agregarHospitalizado = async (h: HospitalizadoFormType) => {
    try {
      const { error } = await supabase.from("hospitalizados").insert([{ ...h }]);
      if (error) throw error;
      await fetchDatos();
    } catch (e: any) {
      Swal.fire("Error", e.message || "No se pudo internar. Crea la tabla hospitalizados", "error");
    }
  };

  const actualizarHospitalizado = async (h: HospitalizadoFormType) => {
    try {
      const { error } = await supabase.from("hospitalizados").update({ ...h }).eq("id", h.id);
      if (error) throw error;
      setEditingItem(null);
      await fetchDatos();
    } catch (e: any) {
      Swal.fire("Error", "No se pudo actualizar.", "error");
    }
  };

  const eliminarHospitalizado = async (id: number) => {
    const result = await Swal.fire({
      title: "¿Dar de alta / Eliminar?",
      text: "Eliminarás este registro de hospitalización",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
    });
    if (result.isConfirmed) {
      await supabase.from("hospitalizados").delete().eq("id", id);
      await fetchDatos();
    }
  };

  return (
    <div className="space-y-6">
      <HospitalizadosHeader />

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <HospitalizadosForm 
          mascotas={mascotas}
          onAdd={agregarHospitalizado}
          onUpdate={actualizarHospitalizado}
          editingHospitalizado={editingItem}
          onCancelEdit={() => setEditingItem(null)}
        />
        <HospitalizadosTable 
          hospitalizados={hospitalizados} 
          loading={loading} 
          onEdit={setEditingItem}
          onDelete={eliminarHospitalizado}
        />
      </div>
    </div>
  );
};

export default Hospitalizados;
