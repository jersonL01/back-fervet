import Header from "../components/Header";
import StatsCards from "../components/StatsCards";
import AppointmentsTable from "../components/AppointmentsTable";
import InventoryCard from "../components/InventoryCard";
import ClinicalSummary from "../components/ClinicalSummary";

const Panel = () => {
  return (
    <>
      <Header />
      <StatsCards />

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <AppointmentsTable />

        <div className="space-y-6">
          <InventoryCard />
          <ClinicalSummary />
        </div>
      </section>
    </>
  );
};

export default Panel;