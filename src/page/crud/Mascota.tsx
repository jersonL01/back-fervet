import { useState } from "react";
import MascotasHeader from "../../components/mascotas/MascotasHeader";
import MascotasForm from "../../components/mascotas/MascotasForm";
import MascotasTable from "../../components/mascotas/MascotasTable";

export type MascotaType = {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  edad: string;
  foto: string;
};

const mascotasIniciales: MascotaType[] = [
  {
    id: 1,
    nombre: "Luna",
    especie: "Perro",
    raza: "Poodle",
    edad: "4 años",
    foto: "",
  },
  {
    id: 2,
    nombre: "Milo",
    especie: "Gato",
    raza: "Siamés",
    edad: "2 años",
    foto: "",
  },
  {
    id: 3,
    nombre: "Rocky",
    especie: "Perro",
    raza: "Labrador",
    edad: "6 años",
    foto: "",
  },
];

const Mascota = () => {
  const [mascotas, setMascotas] = useState<MascotaType[]>(mascotasIniciales);
  const [editingMascota, setEditingMascota] = useState<MascotaType | null>(null);

  const agregarMascota = (mascota: Omit<MascotaType, "id">) => {
    const nuevaMascota: MascotaType = {
      id: Date.now(),
      ...mascota,
    };

    setMascotas((prev) => [...prev, nuevaMascota]);
  };

  const eliminarMascota = (id: number) => {
    setMascotas((prev) => prev.filter((mascota) => mascota.id !== id));
  };

  const actualizarMascota = (mascotaActualizada: MascotaType) => {
    setMascotas((prev) =>
      prev.map((mascota) =>
        mascota.id === mascotaActualizada.id ? mascotaActualizada : mascota
      )
    );
    setEditingMascota(null);
  };

  return (
    <div className="space-y-6">
      <MascotasHeader />

      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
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
        />
      </div>
    </div>
  );
};

export default Mascota;