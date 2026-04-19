import ConfigHeader from "../components/configuracion/ConfigHeader";
import AdminProfileCard from "../components/configuracion/AdminProfileCard";
import UserAccessTable from "../components/configuracion/UserAccessTable";
import SecurityCard from "../components/configuracion/SecurityCard";

const Configuracion = () => {
  return (
    <div className="space-y-6">
      <ConfigHeader />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        <AdminProfileCard />
        <SecurityCard />
      </div>

      <UserAccessTable />
    </div>
  );
};

export default Configuracion;