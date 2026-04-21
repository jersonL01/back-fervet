import ConfigHeader from "./ConfigHeader";
import AdminProfileCard from "./AdminProfileCard";
import UserAccessTable from "./UserAccessTable";
import SecurityCard from "./SecurityCard";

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