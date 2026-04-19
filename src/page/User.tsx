import UsersHeader from "../components/usuarios/UsersHeader";
import UsersStats from "../components/usuarios/UsersStats";
import UsersTable from "../components/usuarios/UsersTable";
import UserCard from "../components/usuarios/UserCard";

const usuarios = [
  {
    id: 1,
    nombre: "Camila Soto",
    correo: "camila@vetadmin.cl",
    rol: "Administrador",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "Matías Pérez",
    correo: "matias@vetadmin.cl",
    rol: "Veterinario",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Fernanda Díaz",
    correo: "fernanda@vetadmin.cl",
    rol: "Recepcionista",
    estado: "Activo",
  },
  {
    id: 4,
    nombre: "Javiera Rojas",
    correo: "javiera@vetadmin.cl",
    rol: "Asistente",
    estado: "Inactivo",
  },
];

const User = () => {
  return (
    <div className="space-y-6">
      <UsersHeader />
      <UsersStats />

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <UsersTable usuarios={usuarios} />

        <div className="space-y-4">
          {usuarios.slice(0, 3).map((usuario) => (
            <UserCard key={usuario.id} usuario={usuario} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default User;