const items = [
  ["Vacuna Triple Felina", "4 unidades"],
  ["Antibiótico oral", "3 unidades"],
  ["Antiparasitario", "5 unidades"],
];

const InventoryCard = () => {
  return (
    <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg">
  <h3 className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
    Inventario crítico
  </h3>
  <p className="mt-1 text-sm text-slate-500">Productos con bajo stock</p>

  <div className="mt-5 space-y-4">
    {items.map((item, index) => (
      <div
        key={index}
        className="flex items-center justify-between rounded-2xl border border-pink-100 bg-gradient-to-r from-pink-50 to-purple-50 px-4 py-3"
      >
        <div>
          <p className="text-sm font-semibold text-slate-900">{item[0]}</p>
          <p className="text-xs text-slate-500">Stock disponible</p>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-purple-600 shadow-sm">
          {item[1]}
        </span>
      </div>
    ))}
  </div>
</div>
  );
};

export default InventoryCard;