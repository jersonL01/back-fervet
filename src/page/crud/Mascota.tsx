import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import MascotasHeader from "../../components/mascotas/MascotasHeader";
import MascotasForm from "../../components/mascotas/MascotasForm";
import MascotasTable from "../../components/mascotas/MascotasTable";
import Swal from "sweetalert2";

export type MascotaType = {
  id: number;
  codigo: number | null;
  nombre: string;
  especie: "Gato" | "Perro";
  raza: string;
  sexo: "Macho" | "Hembra";
  edad: string;
  descripcion: string;
  foto_url: string;
};

export type MascotaFormType = {
  id?: number;
  codigo: number | null;
  nombre: string;
  especie: "Gato" | "Perro";
  raza: string;
  sexo: "Macho" | "Hembra";
  edad: string;
  descripcion: string;
  fotoFile: File | null;
  foto_url?: string;
};

const BUCKET_NAME = "mascotas";

const Mascota = () => {
  const [mascotas, setMascotas] = useState<MascotaType[]>([]);
  const [editingMascota, setEditingMascota] = useState<MascotaType | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchMascotas = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("mascotas")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error("Error al cargar mascotas:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudieron cargar las mascotas",
      });
      setLoading(false);
      return;
    }

    setMascotas((data as MascotaType[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchMascotas();
  }, []);

  const uploadFoto = async (file: File) => {
    const fileExt = file.name.split(".").pop() || "jpg";
    const fileName = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${fileExt}`;
    const filePath = `mascotas/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);

    return data.publicUrl;
  };

  const agregarMascota = async (mascota: MascotaFormType) => {
    try {
      let fotoUrl = "";

      if (mascota.fotoFile) {
        fotoUrl = await uploadFoto(mascota.fotoFile);
      }

      const { error } = await supabase.from("mascotas").insert([
        {
          codigo: mascota.codigo,
          nombre: mascota.nombre,
          especie: mascota.especie,
          raza: mascota.raza,
          sexo: mascota.sexo,
          edad: mascota.edad,
          descripcion: mascota.descripcion,
          foto_url: fotoUrl,
        },
      ]);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Mascota agregada",
        text: "La mascota fue registrada correctamente",
        confirmButtonText: "Aceptar",
      });

      await fetchMascotas();
    } catch (error: any) {
      console.error("Error al agregar mascota:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo agregar la mascota",
      });
    }
  };

  const actualizarMascota = async (mascota: MascotaFormType) => {
    try {
      let fotoUrl = mascota.foto_url || "";

      if (mascota.fotoFile) {
        fotoUrl = await uploadFoto(mascota.fotoFile);
      }

      const { error } = await supabase
        .from("mascotas")
        .update({
          codigo: mascota.codigo,
          nombre: mascota.nombre,
          especie: mascota.especie,
          raza: mascota.raza,
          sexo: mascota.sexo,
          edad: mascota.edad,
          descripcion: mascota.descripcion,
          foto_url: fotoUrl,
        })
        .eq("id", mascota.id);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Mascota actualizada",
        text: "Los cambios se guardaron correctamente",
        confirmButtonText: "Aceptar",
      });

      setEditingMascota(null);
      await fetchMascotas();
    } catch (error: any) {
      console.error("Error al actualizar mascota:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo actualizar la mascota",
      });
    }
  };

  const eliminarMascota = async (id: number) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "¿Eliminar mascota?",
      text: "Esta acción no se puede deshacer",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      const { error } = await supabase.from("mascotas").delete().eq("id", id);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Eliminada",
        text: "La mascota fue eliminada correctamente",
        confirmButtonText: "Aceptar",
      });

      await fetchMascotas();
    } catch (error: any) {
      console.error("Error al eliminar mascota:", error);
      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo eliminar la mascota",
      });
    }
  };

  return (
    <div className="space-y-6">
      <MascotasHeader />

      <div className="grid gap-6 xl:grid-cols-[700px_1fr]">
        <MascotasForm
          onAdd={agregarMascota}
          onUpdate={actualizarMascota}
          editingMascota={editingMascota}
          onCancelEdit={() => setEditingMascota(null)}
        />

        <MascotasTable
          mascotas={mascotas}
          onDelete={eliminarMascota}
          onEdit={setEditingMascota}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Mascota;