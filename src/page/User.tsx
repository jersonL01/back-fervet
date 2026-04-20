import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { supabase } from "../lib/supabase";
import UsersHeader from "../components/usuarios/UsersHeader";
import UsersStats from "../components/usuarios/UsersStats";
import UsersTable from "../components/usuarios/UsersTable";
import UserCard from "../components/usuarios/UserCard";

export type UsuarioType = {
  id: string;
  nombre: string;
  email: string;
  rol: "admin" | "user";
};

const User = () => {
  const [usuarios, setUsuarios] = useState<UsuarioType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("id, nombre, email, rol")
        .order("nombre", { ascending: true });

      if (error) throw error;

      setUsuarios((data as UsuarioType[]) || []);
    } catch (error: any) {
      console.error("Error al cargar usuarios:", error);

      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudieron cargar los usuarios",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const cambiarRol = async (id: string, rolActual: "admin" | "user") => {
    const nuevoRol = rolActual === "admin" ? "user" : "admin";

    const result = await Swal.fire({
      icon: "question",
      title: "Cambiar rol",
      text: `¿Quieres cambiar el rol a ${nuevoRol}?`,
      showCancelButton: true,
      confirmButtonText: "Sí, cambiar",
      cancelButtonText: "Cancelar",
    });

    if (!result.isConfirmed) return;

    try {
      const { error } = await supabase
        .from("profiles")
        .update({ rol: nuevoRol })
        .eq("id", id);

      if (error) throw error;

      await Swal.fire({
        icon: "success",
        title: "Rol actualizado",
        text: `El usuario ahora es ${nuevoRol}`,
        confirmButtonText: "Aceptar",
      });

      await fetchUsuarios();
    } catch (error: any) {
      console.error("Error al cambiar rol:", error);

      await Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message || "No se pudo cambiar el rol",
      });
    }
  };

  return (
    <div className="space-y-6">
      <UsersHeader />
      <UsersStats usuarios={usuarios} />

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <UsersTable
          usuarios={usuarios}
          loading={loading}
          onChangeRole={cambiarRol}
        />

        <div className="space-y-4">
          {usuarios.slice(0, 3).map((usuario) => (
            <UserCard
              key={usuario.id}
              usuario={usuario}
              onChangeRole={cambiarRol}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default User;