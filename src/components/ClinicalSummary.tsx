const ClinicalSummary = () => {
  return (
    <div className="rounded-3xl border border-pink-200 bg-gradient-to-br from-purple-600 via-fuchsia-500 to-pink-500 p-6 text-white shadow-sm">
  <h3 className="text-lg font-bold">Resumen clínico</h3>
  <p className="mt-1 text-sm text-pink-100">Indicadores rápidos del día</p>

  <div className="mt-5 grid grid-cols-2 gap-4">
    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
      <p className="text-sm text-pink-100">Controles</p>
      <h4 className="mt-2 text-2xl font-bold">12</h4>
    </div>

    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
      <p className="text-sm text-pink-100">Vacunas</p>
      <h4 className="mt-2 text-2xl font-bold">09</h4>
    </div>

    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
      <p className="text-sm text-pink-100">Cirugías</p>
      <h4 className="mt-2 text-2xl font-bold">02</h4>
    </div>

    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
      <p className="text-sm text-pink-100">Hospitalizados</p>
      <h4 className="mt-2 text-2xl font-bold">03</h4>
    </div>
  </div>
</div>
  );
};

export default ClinicalSummary;